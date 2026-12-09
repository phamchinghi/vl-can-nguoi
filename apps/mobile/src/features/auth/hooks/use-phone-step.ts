import { useCallback, useState } from 'react';
import { submitPhone } from './submit-phone';
import { useAsyncStatus } from './use-async-status';
import { useAuthApi } from './use-auth-api';
import { useOtpSentRedirect } from './use-otp-sent-redirect';

export interface PhoneStep {
  phone: string;
  errorText: string | null;
  isSending: boolean;
  onChangePhone: (text: string) => void;
  onSubmit: () => void;
}

export function usePhoneStep(): PhoneStep {
  const api = useAuthApi();
  const onSent = useOtpSentRedirect();
  const status = useAsyncStatus();
  const [phone, setPhone] = useState('');
  const onSubmit = useCallback(
    () =>
      status.track(
        submitPhone({ phone, requestOtp: api.requestOtp, onSent, onError: status.setErrorText }),
      ),
    [phone, api, onSent, status],
  );
  return {
    phone,
    errorText: status.errorText,
    isSending: status.isBusy,
    onChangePhone: setPhone,
    onSubmit,
  };
}
