import type { UserRole } from '../constants/enums';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Hồ sơ của chính người dùng; không có liên hệ của người khác (BR-33).
export interface SessionUser {
  id: string;
  displayName: string;
  role: UserRole;
  areaId: string | null;
  isVerified: boolean;
}

export const AuthStatus = {
  Authenticated: 'authenticated',
  RegistrationRequired: 'registration_required',
} as const;
export type AuthStatus = (typeof AuthStatus)[keyof typeof AuthStatus];

export interface AuthenticatedResult {
  status: typeof AuthStatus.Authenticated;
  tokens: AuthTokens;
  user: SessionUser;
}

export interface RegistrationRequiredResult {
  status: typeof AuthStatus.RegistrationRequired;
  registrationToken: string;
}

export type VerifyOtpResult = AuthenticatedResult | RegistrationRequiredResult;

export interface AreaOption {
  id: string;
  name: string;
}

export interface OtpRequestResult {
  resendAfterSeconds: number;
}
