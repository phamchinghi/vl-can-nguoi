import { MESSAGES } from '@can-nguoi/shared';
import { Banner } from '@/components/banner';
import { PageTitle } from '@/components/page-title';
import { TextField } from '@/components/text-field';
import type { PhoneStep } from '../hooks/use-phone-step';

export function PhoneForm({ step }: { step: PhoneStep }) {
  return (
    <>
      <PageTitle title={MESSAGES.auth.loginTitle}>{MESSAGES.auth.loginHint}</PageTitle>
      <TextField
        label={MESSAGES.auth.phoneLabel}
        prefix={MESSAGES.auth.phonePrefix}
        placeholder={MESSAGES.auth.phonePlaceholder}
        keyboardType="phone-pad"
        autoComplete="tel"
        value={step.phone}
        onChangeText={step.onChangePhone}
        errorText={step.errorText ?? undefined}
      />
      <Banner text={MESSAGES.auth.phoneBanner} />
    </>
  );
}
