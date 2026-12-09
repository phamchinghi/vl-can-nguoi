import type { UserRole } from '@can-nguoi/shared';

export interface AccessClaims {
  userId: string;
  role: UserRole;
}

export abstract class TokenSigner {
  abstract signAccess(claims: AccessClaims): string;
  // Ném AppError(Unauthorized) nếu token sai, hết hạn hoặc không phải token truy cập.
  abstract readAccess(token: string): AccessClaims;
  abstract signRegistration(phone: string): string;
  // Ném AppError(Unauthorized) nếu token sai, hết hạn hoặc không phải token đăng ký.
  abstract readRegistration(token: string): string;
}
