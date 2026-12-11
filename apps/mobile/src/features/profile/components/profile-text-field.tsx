import { Controller, type Control } from 'react-hook-form';
import type { UpdateProfileInput } from '@can-nguoi/shared';
import { TextField } from '@/components/text-field';
import { getFieldMessage } from '@/lib/field-message';

type TextFieldName = 'displayName' | 'zaloPhone' | 'facebookUrl';

interface ProfileTextFieldProps {
  control: Control<UpdateProfileInput>;
  name: TextFieldName;
  label: string;
  helpText?: string;
  isRequired?: boolean;
}

export function ProfileTextField({ control, name, ...text }: ProfileTextFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...text}
          autoCapitalize="none"
          value={field.value ?? ''}
          onChangeText={field.onChange}
          errorText={getFieldMessage(fieldState.error?.message)}
        />
      )}
    />
  );
}
