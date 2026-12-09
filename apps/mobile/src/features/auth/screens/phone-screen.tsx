import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { PhoneForm } from '../components/phone-form';
import { useAuthNav } from '../hooks/use-auth-nav';
import { usePhoneStep } from '../hooks/use-phone-step';

export function PhoneScreen() {
  const step = usePhoneStep();
  const nav = useAuthNav();
  const submit = (
    <Button label={MESSAGES.auth.sendCode} onPress={step.onSubmit} disabled={step.isSending} />
  );
  return (
    <Screen footer={submit} topBar={<TopNav onClose={nav.close} />}>
      <PhoneForm step={step} />
    </Screen>
  );
}
