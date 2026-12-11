import {
  TIME,
  defaultDuration,
  toVietnamDateString,
  type EmployerJobDetail,
} from '@can-nguoi/shared';
import { CUSTOM_TEMPLATE_ID } from '@/constants/post';
import type { PostFormValues } from './post-form-values';

const MILLIS_PER_DAY =
  TIME.millisPerSecond * TIME.secondsPerMinute * TIME.minutesPerHour * TIME.hoursPerDay;

// Số ngày từ hôm nay (giờ Việt Nam) tới ngày bắt đầu; âm nếu ngày đó đã qua.
export function startOffsetFrom(startDate: string, now: Date): number {
  const today = Date.parse(toVietnamDateString(now));
  return Math.round((Date.parse(startDate) - today) / MILLIS_PER_DAY);
}

function toContentValues(detail: EmployerJobDetail) {
  return {
    categoryId: detail.categoryId,
    title: detail.title,
    description: detail.description ?? '',
    shifts: detail.shifts,
    workHours: detail.workHours ?? '',
    slots: String(detail.slots),
    areaId: detail.areaId,
    addressDetail: detail.addressDetail ?? '',
  };
}

function toPayValues(detail: EmployerJobDetail) {
  return {
    payType: detail.payType,
    payFrom: String(detail.payFrom),
    payTo: detail.payTo === null ? '' : String(detail.payTo),
    payNote: detail.payNote ?? '',
    isUrgent: detail.isUrgent,
    durationDays: defaultDuration(detail.isUrgent),
  };
}

// FN-06: dữ liệu tin cũ vào biểu mẫu FN-05. Chủ tin đã đồng ý hiển thị liên hệ khi đăng.
export function detailToFormValues(detail: EmployerJobDetail, now: Date): PostFormValues {
  const { contact } = detail;
  return {
    templateId: CUSTOM_TEMPLATE_ID,
    ...toContentValues(detail),
    ...toPayValues(detail),
    startOffset: startOffsetFrom(detail.startDate, now),
    phone: contact.phone ?? '',
    zaloPhone: contact.zaloPhone ?? '',
    facebookUrl: contact.facebookUrl ?? '',
    isConsentGiven: true,
  };
}

// Đăng lại là tin mới nên ngày bắt đầu không được lùi về quá khứ.
export function detailToRepostValues(detail: EmployerJobDetail, now: Date): PostFormValues {
  const values = detailToFormValues(detail, now);
  return { ...values, startOffset: Math.max(values.startOffset, 0) };
}
