import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { StepIndicator } from '@/components/step-indicator';
import { ProfileFields } from '../components/profile-fields';
import { useProfileStep } from '../hooks/use-profile-step';

const STEP = { current: 2, total: 2 } as const;

export function ProfileScreen() {
  const { form, errorText, canSubmit, onSubmit } = useProfileStep();
  const finish = <Button label={MESSAGES.auth.finish} onPress={onSubmit} disabled={!canSubmit} />;
  return (
    <Screen footer={finish}>
      <StepIndicator {...STEP} />
      <PageTitle title={MESSAGES.auth.profileTitle} />
      <ProfileFields control={form.control} />
      {errorText ? <AppText tone="urgent">{errorText}</AppText> : null}
    </Screen>
  );
}
