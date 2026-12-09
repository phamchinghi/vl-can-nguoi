import type { AccountStatus, UserRole } from '@can-nguoi/shared';

// Bản ghi tài khoản mà service được thấy; Prisma entity không đi ra khỏi repository.
export interface AccountRecord {
  id: string;
  displayName: string;
  role: UserRole;
  status: AccountStatus;
  areaId: string | null;
  isVerified: boolean;
  lockReason: string | null;
}

export interface NewAccount {
  phone: string;
  role: UserRole;
  displayName: string;
  areaId: string;
  termsAcceptedAt: Date;
  termsVersion: string;
}

export interface RefreshTokenRecord {
  id: string;
  userId: string;
}

export interface NewRefreshToken {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}
