import { addDays, addVietnamDays, type JobDetail, type SessionUser } from '@can-nguoi/shared';
import { parseAmount, type PostFormValues } from './post-form-values';

export interface PreviewContext {
  values: PostFormValues;
  user: SessionUser;
  areaName: string;
  now: Date;
}

const textOrNull = (text: string): string | null => text.trim() || null;

function toPreviewPay(values: PostFormValues) {
  return {
    payType: values.payType,
    payFrom: parseAmount(values.payFrom),
    payTo: values.payTo.trim() ? parseAmount(values.payTo) : null,
    payNote: textOrNull(values.payNote),
  };
}

function toPreviewContent({ values, areaName, now }: PreviewContext) {
  return {
    title: values.title.trim(),
    description: textOrNull(values.description),
    shifts: values.shifts,
    workHours: textOrNull(values.workHours),
    startDate: addVietnamDays(now, values.startOffset),
    slots: parseAmount(values.slots),
    areaName,
    addressDetail: textOrNull(values.addressDetail),
    isUrgent: values.isUrgent,
  };
}

// Dựng tin như người tìm việc sẽ thấy (bước 3). Không có liên hệ (BR-33).
export function toPreviewJob(context: PreviewContext): JobDetail {
  const { values, user, now } = context;
  return {
    id: '',
    employerName: user.displayName,
    isEmployerVerified: user.isVerified,
    isRecruiting: true,
    refreshedAt: now.toISOString(),
    expiresAt: addDays(now, values.durationDays).toISOString(),
    ...toPreviewContent(context),
    ...toPreviewPay(values),
  };
}
