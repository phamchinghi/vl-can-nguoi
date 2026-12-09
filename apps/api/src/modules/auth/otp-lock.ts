import { AUTH_LIMITS, ErrorCode } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import type { OtpThrottleStore } from './ports/otp-throttle-store';

export function otpLockedError(): AppError {
  return new AppError(ErrorCode.OtpLocked, { params: { minutes: AUTH_LIMITS.otpLockMinutes } });
}

export async function assertOtpNotLocked(throttle: OtpThrottleStore, phone: string): Promise<void> {
  if (await throttle.isLocked(phone)) throw otpLockedError();
}
