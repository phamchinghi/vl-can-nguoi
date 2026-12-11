import {
  JobShift,
  PayType,
  allowedDurations,
  addVietnamDays,
  defaultDuration,
  type CreateJobFormValues,
  type JobTemplateOption,
} from '@can-nguoi/shared';
import {
  CUSTOM_TEMPLATE_ID,
  DEFAULT_SLOTS,
  DEFAULT_START_OFFSET,
  DIGITS_ONLY,
} from '@/constants/post';

// Giá trị người dùng nhập; số tiền và số người giữ dạng chuỗi cho ô nhập.
export interface PostFormValues {
  templateId: string;
  categoryId: string;
  title: string;
  description: string;
  shifts: JobShift[];
  workHours: string;
  startOffset: number;
  payType: PayType;
  payFrom: string;
  payTo: string;
  payNote: string;
  slots: string;
  areaId: string;
  addressDetail: string;
  isUrgent: boolean;
  durationDays: number;
  phone: string;
  zaloPhone: string;
  facebookUrl: string;
  isConsentGiven: boolean;
}

export interface FormDefaults {
  phone: string;
  areaId: string;
  isConsentGiven: boolean;
}

function contentDefaults(areaId: string) {
  return {
    templateId: CUSTOM_TEMPLATE_ID,
    categoryId: '',
    title: '',
    description: '',
    shifts: [] as JobShift[],
    workHours: '',
    startOffset: DEFAULT_START_OFFSET,
    slots: DEFAULT_SLOTS,
    areaId,
    addressDetail: '',
  };
}

function payDefaults() {
  return {
    payType: PayType.Daily,
    payFrom: '',
    payTo: '',
    payNote: '',
    isUrgent: false,
    durationDays: defaultDuration(false),
  };
}

export function buildDefaultValues(defaults: FormDefaults): PostFormValues {
  return {
    ...contentDefaults(defaults.areaId),
    ...payDefaults(),
    phone: defaults.phone,
    zaloPhone: '',
    facebookUrl: '',
    isConsentGiven: defaults.isConsentGiven,
  };
}

// Mẫu điền sẵn tiêu đề, ngành, mô tả, ca làm, hình thức lương.
export function applyTemplate(values: PostFormValues, template: JobTemplateOption): PostFormValues {
  return {
    ...values,
    templateId: template.id,
    categoryId: template.categoryId,
    title: template.title,
    description: template.description,
    shifts: template.shifts,
    payType: template.payType,
  };
}

// Đổi cờ Cần gấp thì thời hạn về mặc định của nhóm mới (QT-03).
export function setUrgent(values: PostFormValues, isUrgent: boolean): PostFormValues {
  return { ...values, isUrgent, durationDays: defaultDuration(isUrgent) };
}

export function durationOptions(isUrgent: boolean): readonly number[] {
  return allowedDurations(isUrgent);
}

export function parseAmount(text: string): number {
  const digits = text.replace(DIGITS_ONLY, '');
  return digits ? Number(digits) : Number.NaN;
}

function blankToUndefined(text: string): string | undefined {
  const trimmed = text.trim();
  return trimmed || undefined;
}

function toContentInput(values: PostFormValues, now: Date) {
  return {
    categoryId: values.categoryId,
    areaId: values.areaId,
    title: values.title,
    description: blankToUndefined(values.description),
    shifts: values.shifts,
    workHours: blankToUndefined(values.workHours),
    startDate: addVietnamDays(now, values.startOffset),
    slots: parseAmount(values.slots),
    addressDetail: blankToUndefined(values.addressDetail),
  };
}

function toPayInput(values: PostFormValues) {
  return {
    payType: values.payType,
    payFrom: parseAmount(values.payFrom),
    payTo: values.payTo.trim() ? parseAmount(values.payTo) : undefined,
    payNote: blankToUndefined(values.payNote),
    isUrgent: values.isUrgent,
    durationDays: values.durationDays,
  };
}

export function toCreateJobInput(values: PostFormValues, now: Date): CreateJobFormValues {
  return {
    ...toContentInput(values, now),
    ...toPayInput(values),
    isConsentGiven: values.isConsentGiven as true,
    phone: values.phone,
    zaloPhone: values.zaloPhone,
    facebookUrl: values.facebookUrl,
  };
}
