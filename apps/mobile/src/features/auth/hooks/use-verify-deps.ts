import { useMemo } from 'react';
import type { SubmitCodeDeps } from './submit-code';
import { useAuthApi } from './use-auth-api';
import { useFinishLogin } from './use-finish-login';
import { useLockedRedirect } from './use-locked-redirect';
import { useRegistrationRedirect } from './use-registration-redirect';

export type VerifyActions = Pick<
  SubmitCodeDeps,
  'verifyOtp' | 'onAuthenticated' | 'onRegistrationRequired' | 'onLocked'
>;

export function useVerifyDeps(): VerifyActions {
  const api = useAuthApi();
  const onAuthenticated = useFinishLogin();
  const onRegistrationRequired = useRegistrationRedirect();
  const onLocked = useLockedRedirect();
  return useMemo(
    () => ({ verifyOtp: api.verifyOtp, onAuthenticated, onRegistrationRequired, onLocked }),
    [api, onAuthenticated, onRegistrationRequired, onLocked],
  );
}
