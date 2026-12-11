import type { ProfileView, UpdateProfileInput } from '@can-nguoi/shared';

const EMPTY_TEXT = '';

// Ô để trống gửi lên là chuỗi rỗng; schema đổi thành "không có".
export function toFormValues(profile: ProfileView): UpdateProfileInput {
  return {
    displayName: profile.displayName,
    areaId: profile.areaId ?? EMPTY_TEXT,
    zaloPhone: profile.zaloPhone ?? EMPTY_TEXT,
    facebookUrl: profile.facebookUrl ?? EMPTY_TEXT,
    interestCategoryIds: profile.interestCategoryIds,
    interestAreaIds: profile.interestAreaIds,
  };
}

// Bật hoặc tắt một mã trong danh sách, không vượt quá giới hạn.
export function toggleId(ids: string[], id: string, max: number): string[] {
  if (ids.includes(id)) return ids.filter((existing) => existing !== id);
  return ids.length >= max ? ids : [...ids, id];
}
