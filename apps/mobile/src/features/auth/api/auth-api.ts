import type {
  AuthenticatedResult,
  OtpRequestResult,
  RegisterInput,
  VerifyOtpResult,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

export interface AuthApi {
  requestOtp(phone: string): Promise<OtpRequestResult>;
  verifyOtp(phone: string, code: string): Promise<VerifyOtpResult>;
  register(input: RegisterInput): Promise<AuthenticatedResult>;
}

export function createAuthApi(client: ApiClient): AuthApi {
  return {
    requestOtp: (phone) => client.post(API_PATHS.requestOtp, { phone }),
    verifyOtp: (phone, code) => client.post(API_PATHS.verifyOtp, { phone, code }),
    register: (input) => client.post(API_PATHS.register, input),
  };
}
