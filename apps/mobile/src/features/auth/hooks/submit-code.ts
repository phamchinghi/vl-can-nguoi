import {
  AuthStatus,
  ErrorCode,
  type AuthenticatedResult,
  type VerifyOtpResult,
} from '@can-nguoi/shared';
import { ApiError } from '@/lib/api/api-error';
import { getErrorMessage } from '@/lib/api/error-message';

export interface SubmitCodeDeps {
  phone: string;
  code: string;
  verifyOtp: (phone: string, code: string) => Promise<VerifyOtpResult>;
  onAuthenticated: (result: AuthenticatedResult) => Promise<void>;
  onRegistrationRequired: (registrationToken: string) => void;
  onLocked: (message: string) => void;
  onError: (message: string | null) => void;
}

function isLockedError(error: unknown): error is ApiError {
  return error instanceof ApiError && error.code === ErrorCode.AccountLocked;
}

export async function submitCode(deps: SubmitCodeDeps): Promise<void> {
  deps.onError(null);
  try {
    const result = await deps.verifyOtp(deps.phone, deps.code);
    if (result.status === AuthStatus.Authenticated) await deps.onAuthenticated(result);
    else deps.onRegistrationRequired(result.registrationToken);
  } catch (error) {
    if (isLockedError(error)) deps.onLocked(error.message);
    else deps.onError(getErrorMessage(error));
  }
}
