import type { Control } from 'react-hook-form';
import { MESSAGES, type ProfileFormValues } from '@can-nguoi/shared';
import { ProfileAreaField } from './profile-area-field';
import { ProfileConsentField } from './profile-consent-field';
import { ProfileNameField } from './profile-name-field';
import { TermsLabel } from './terms-label';

export function ProfileFields({ control }: { control: Control<ProfileFormValues> }) {
  return (
    <>
      <ProfileNameField control={control} />
      <ProfileAreaField control={control} />
      <ProfileConsentField
        control={control}
        name="isAgeConfirmed"
        label={MESSAGES.auth.ageConfirm}
      />
      <ProfileConsentField control={control} name="isTermsAccepted" label={<TermsLabel />} />
    </>
  );
}
