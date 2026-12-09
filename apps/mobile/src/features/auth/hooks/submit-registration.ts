import {
  ErrorCode,
  type AuthenticatedResult,
  type ProfileFormValues,
  type RegisterInput,
  type UserRole,
} from '@can-nguoi/shared';
import { ApiError } from '@/lib/api/api-error';
import { getErrorMessage } from '@/lib/api/error-message';

export interface FlowCredentials {
  registrationToken: string;
  role: UserRole | null;
}

// Thiếu vai trò (vào thẳng màn hồ sơ) thì không dựng được yêu cầu: phải bắt đầu lại.
export function toRegisterInput(
  values: ProfileFormValues,
  flow: FlowCredentials,
): RegisterInput | null {
  if (!flow.role || !flow.registrationToken) return null;
  return { ...values, registrationToken: flow.registrationToken, role: flow.role } as RegisterInput;
}

export interface SubmitRegistrationDeps {
  input: RegisterInput | null;
  register: (input: RegisterInput) => Promise<AuthenticatedResult>;
  onAuthenticated: (result: AuthenticatedResult) => Promise<void>;
  onSessionExpired: () => void;
  onError: (message: string | null) => void;
}

export async function submitRegistration(deps: SubmitRegistrationDeps): Promise<void> {
  if (!deps.input) return deps.onSessionExpired();
  deps.onError(null);
  try {
    await deps.onAuthenticated(await deps.register(deps.input));
  } catch (error) {
    if (error instanceof ApiError && error.code === ErrorCode.Unauthorized) deps.onSessionExpired();
    else deps.onError(getErrorMessage(error));
  }
}
