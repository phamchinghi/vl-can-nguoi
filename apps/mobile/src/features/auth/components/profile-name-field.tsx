import { Controller, type Control } from 'react-hook-form';
import { MESSAGES, UserRole, type ProfileFormValues } from '@can-nguoi/shared';
import { TextField } from '@/components/text-field';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { getFieldMessage } from '@/lib/field-message';

const COPY = {
  [UserRole.Employer]: {
    label: MESSAGES.auth.nameLabelEmployer,
    help: MESSAGES.auth.nameHelpEmployer,
  },
  [UserRole.Seeker]: { label: MESSAGES.auth.nameLabelSeeker, help: undefined },
} as const;

export function ProfileNameField({ control }: { control: Control<ProfileFormValues> }) {
  const role = useAuthFlowStore((state) => state.role);
  const copy = COPY[role === UserRole.Employer ? UserRole.Employer : UserRole.Seeker];
  return (
    <Controller
      control={control}
      name="displayName"
      render={({ field, fieldState }) => (
        <TextField
          label={copy.label}
          helpText={copy.help}
          isRequired
          value={field.value}
          onChangeText={field.onChange}
          errorText={fieldState.isDirty ? getFieldMessage(fieldState.error?.message) : undefined}
        />
      )}
    />
  );
}
