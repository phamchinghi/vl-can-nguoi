import { useCallback } from 'react';
import type { ProfileFormValues } from '@can-nguoi/shared';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { submitRegistration, toRegisterInput } from './submit-registration';
import { useAsyncStatus } from './use-async-status';
import { useRegistrationDeps } from './use-registration-deps';

export interface SubmitProfileState {
  errorText: string | null;
  isBusy: boolean;
  submit: (values: ProfileFormValues) => Promise<void>;
}

export function useSubmitProfile(): SubmitProfileState {
  const actions = useRegistrationDeps();
  const flow = useAuthFlowStore();
  const status = useAsyncStatus();
  const submit = useCallback(
    (values: ProfileFormValues) => {
      const input = toRegisterInput(values, flow);
      return status.track(submitRegistration({ ...actions, input, onError: status.setErrorText }));
    },
    [actions, flow, status],
  );
  return { errorText: status.errorText, isBusy: status.isBusy, submit };
}
