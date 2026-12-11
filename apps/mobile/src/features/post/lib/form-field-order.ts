import type { PostFieldName } from './validate-post-form';

// Thứ tự trường trên biểu mẫu, dùng để cuộn tới lỗi đầu tiên (A3).
export const FIELD_ORDER: readonly PostFieldName[] = [
  'title',
  'categoryId',
  'shifts',
  'payType',
  'payFrom',
  'payTo',
  'payNote',
  'slots',
  'startOffset',
  'areaId',
  'addressDetail',
  'description',
  'workHours',
  'durationDays',
  'phone',
  'zaloPhone',
  'facebookUrl',
  'isConsentGiven',
];
