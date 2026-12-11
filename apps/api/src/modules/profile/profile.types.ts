import type { UserRole } from '@can-nguoi/shared';

export interface ProfileRecord {
  id: string;
  phone: string;
  displayName: string;
  role: UserRole;
  areaId: string | null;
  zaloPhone: string | null;
  facebookUrl: string | null;
  isVerified: boolean;
  interestCategoryIds: string[];
  interestAreaIds: string[];
}

export interface ProfileChange {
  displayName: string;
  areaId: string;
  zaloPhone: string | null;
  facebookUrl: string | null;
  interestCategoryIds: string[];
  interestAreaIds: string[];
}

export interface ProfileStore {
  find(userId: string): Promise<ProfileRecord | null>;
  save(userId: string, change: ProfileChange): Promise<ProfileRecord>;
  setRole(userId: string, role: UserRole): Promise<ProfileRecord>;
}
