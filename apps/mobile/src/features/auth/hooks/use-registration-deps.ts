import { useMemo } from 'react';
import type { SubmitRegistrationDeps } from './submit-registration';
import { useAuthApi } from './use-auth-api';
import { useFinishLogin } from './use-finish-login';
import { useRestartAuthFlow } from './use-restart-auth-flow';

export type RegistrationActions = Pick<
  SubmitRegistrationDeps,
  'register' | 'onAuthenticated' | 'onSessionExpired'
>;

export function useRegistrationDeps(): RegistrationActions {
  const api = useAuthApi();
  const onAuthenticated = useFinishLogin();
  const onSessionExpired = useRestartAuthFlow();
  return useMemo(
    () => ({ register: api.register, onAuthenticated, onSessionExpired }),
    [api, onAuthenticated, onSessionExpired],
  );
}
