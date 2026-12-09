import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { StepIndicator } from '@/components/step-indicator';
import { RoleOptions } from '../components/role-options';
import { useRoleStep } from '../hooks/use-role-step';

const STEP = { current: 1, total: 2 } as const;

export function RoleScreen() {
  const step = useRoleStep();
  const next = <Button label={MESSAGES.auth.roleContinue} onPress={step.onContinue} />;
  return (
    <Screen footer={next}>
      <StepIndicator {...STEP} />
      <PageTitle title={MESSAGES.auth.rolePrompt}>{MESSAGES.auth.roleHint}</PageTitle>
      <RoleOptions step={step} />
    </Screen>
  );
}
