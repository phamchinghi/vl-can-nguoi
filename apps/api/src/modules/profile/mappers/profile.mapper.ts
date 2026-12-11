import type { ProfileView, SessionUser } from '@can-nguoi/shared';
import type { ProfileRecord } from '../profile.types';

export function toProfileView(record: ProfileRecord, activeJobCount: number): ProfileView {
  return {
    phone: record.phone,
    displayName: record.displayName,
    role: record.role,
    areaId: record.areaId,
    zaloPhone: record.zaloPhone,
    facebookUrl: record.facebookUrl,
    interestCategoryIds: record.interestCategoryIds,
    interestAreaIds: record.interestAreaIds,
    activeJobCount,
  };
}

export function toSessionUser(record: ProfileRecord): SessionUser {
  return {
    id: record.id,
    displayName: record.displayName,
    role: record.role,
    areaId: record.areaId,
    isVerified: record.isVerified,
  };
}
