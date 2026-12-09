import { Controller, type Control } from 'react-hook-form';
import type { ReactNode } from 'react';
import type { ProfileFormValues } from '@can-nguoi/shared';
import { Checkbox } from '@/components/checkbox';

interface ProfileConsentFieldProps {
  control: Control<ProfileFormValues>;
  name: 'isAgeConfirmed' | 'isTermsAccepted';
  label: ReactNode;
}

export function ProfileConsentField({ control, name, label }: ProfileConsentFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Checkbox label={label} isChecked={field.value} onToggle={field.onChange} />
      )}
    />
  );
}
