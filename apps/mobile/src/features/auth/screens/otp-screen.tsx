import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { OtpCodeField } from '../components/otp-code-field';
import { OtpHeader } from '../components/otp-header';
import { ResendButton } from '../components/resend-button';
import { useAuthNav } from '../hooks/use-auth-nav';
import { useResendCode } from '../hooks/use-resend-code';
import { useVerifyCode } from '../hooks/use-verify-code';
import { useAuthFlowStore } from '../state/auth-flow-store';

export function OtpScreen() {
  const phone = useAuthFlowStore((state) => state.phone);
  const verify = useVerifyCode();
  const resend = useResendCode();
  const nav = useAuthNav();
  const submit = (
    <Button label={MESSAGES.auth.verify} onPress={verify.onSubmit} disabled={!verify.canSubmit} />
  );
  return (
    <Screen footer={submit} topBar={<TopNav onBack={nav.goBack} />}>
      <OtpHeader phone={phone} onChangePhone={nav.goBack} />
      <OtpCodeField verify={verify} resendErrorText={resend.errorText} />
      <ResendButton remaining={resend.remaining} onResend={resend.onResend} />
    </Screen>
  );
}
