import { useCallback, useState } from 'react';
import { AUTH_LIMITS } from '@can-nguoi/shared';
import { getErrorMessage } from '@/lib/api/error-message';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { useAuthApi } from './use-auth-api';
import { useResendCountdown } from './use-resend-countdown';

export interface ResendState {
  remaining: number;
  errorText: string | null;
  onResend: () => void;
}

// A4: chỉ gửi lại được sau 60 giây; mã cũ mất hiệu lực ở máy chủ khi có mã mới.
export function useResendCode(): ResendState {
  const api = useAuthApi();
  const phone = useAuthFlowStore((state) => state.phone);
  const { remaining, restart } = useResendCountdown(AUTH_LIMITS.otpResendSeconds);
  const [errorText, setErrorText] = useState<string | null>(null);
  const onResend = useCallback(async () => {
    try {
      await api.requestOtp(phone);
      restart();
      setErrorText(null);
    } catch (error) {
      setErrorText(getErrorMessage(error));
    }
  }, [api, phone, restart]);
  return { remaining, errorText, onResend };
}
