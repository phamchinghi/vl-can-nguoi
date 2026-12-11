import {
  ErrorCode,
  FieldErrorCode,
  JOB_LIMITS,
  JobStatus,
  addDays,
  allowedDurations,
  daysToMillis,
} from '@can-nguoi/shared';
import { AppError } from '../../../common/errors/app-error';
import { isExpiredTooLong } from './job-actions.policy';

export interface ExtensionRequest {
  status: JobStatus;
  isUrgent: boolean;
  expiresAt: Date | null;
  firstActiveAt: Date | null;
  days: number;
  now: Date;
}

function assertDaysAllowed({ isUrgent, days }: ExtensionRequest): void {
  if (allowedDurations(isUrgent).includes(days)) return;
  throw new AppError(ErrorCode.ValidationFailed, {
    details: [{ field: 'days', code: FieldErrorCode.JobDurationNotAllowed }],
  });
}

function assertWithinReopenWindow({ status, expiresAt, now }: ExtensionRequest): void {
  if (status !== JobStatus.Expired || !isExpiredTooLong(expiresAt, now)) return;
  throw new AppError(ErrorCode.JobExtendWindowPassed, {
    params: { days: JOB_LIMITS.reopenExpiredWithinDays },
  });
}

function assertWithinLifetime(firstActiveAt: Date | null, newExpiry: Date): void {
  if (!firstActiveAt) return;
  const lifetime = newExpiry.getTime() - firstActiveAt.getTime();
  if (lifetime <= daysToMillis(JOB_LIMITS.maxTotalLifetimeDays)) return;
  throw new AppError(ErrorCode.JobLifetimeExceeded, {
    params: { days: JOB_LIMITS.maxTotalLifetimeDays },
  });
}

// FN-06: hạn mới = max(hiện tại, hạn cũ) + số ngày chọn; tổng đời tin không quá 60 ngày.
export function planExtension(request: ExtensionRequest): Date {
  assertDaysAllowed(request);
  assertWithinReopenWindow(request);
  const base =
    request.expiresAt && request.expiresAt > request.now ? request.expiresAt : request.now;
  const newExpiry = addDays(base, request.days);
  assertWithinLifetime(request.firstActiveAt, newExpiry);
  return newExpiry;
}
