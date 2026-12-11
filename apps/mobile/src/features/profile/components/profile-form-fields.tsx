import type { UseFormReturn } from 'react-hook-form';
import { MESSAGES, UserRole, type UpdateProfileInput } from '@can-nguoi/shared';
import { InterestFields } from './interest-fields';
import { ProfileAreaSelect } from './profile-area-select';
import { ProfileContactFields } from './profile-contact-fields';
import { ProfileTextField } from './profile-text-field';

const NAME_LABELS = {
  [UserRole.Employer]: MESSAGES.auth.nameLabelEmployer,
  [UserRole.Seeker]: MESSAGES.auth.nameLabelSeeker,
  [UserRole.Admin]: MESSAGES.auth.nameLabelSeeker,
} as const;

interface ProfileFormFieldsProps {
  form: UseFormReturn<UpdateProfileInput>;
  role: UserRole;
}

export function ProfileFormFields({ form, role }: ProfileFormFieldsProps) {
  const { control } = form;
  return (
    <>
      <ProfileTextField control={control} name="displayName" label={NAME_LABELS[role]} isRequired />
      <ProfileAreaSelect control={control} />
      <ProfileContactFields control={control} />
      {role === UserRole.Seeker ? <InterestFields control={control} /> : null}
    </>
  );
}
