import { useCallback, useState } from 'react';
import { AUTH_LIMITS } from '@can-nguoi/shared';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { submitCode } from './submit-code';
import { useAsyncStatus } from './use-async-status';
import { useVerifyDeps } from './use-verify-deps';

export interface VerifyCodeState {
  code: string;
  errorText: string | null;
  canSubmit: boolean;
  onChangeCode: (text: string) => void;
  onSubmit: () => void;
}

export function useVerifyCode(): VerifyCodeState {
  const actions = useVerifyDeps();
  const phone = useAuthFlowStore((state) => state.phone);
  const status = useAsyncStatus();
  const [code, setCode] = useState('');
  const onSubmit = useCallback(
    () => status.track(submitCode({ ...actions, phone, code, onError: status.setErrorText })),
    [actions, phone, code, status],
  );
  const onChangeCode = useCallback(
    (text: string) => {
      setCode(text);
      status.setErrorText(null);
    },
    [status],
  );
  const canSubmit = code.length === AUTH_LIMITS.otpLength && !status.isBusy;
  return { code, errorText: status.errorText, canSubmit, onChangeCode, onSubmit };
}
