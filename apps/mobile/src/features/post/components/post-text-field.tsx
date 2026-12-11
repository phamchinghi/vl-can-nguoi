import { Controller, type Control } from 'react-hook-form';
import type { TextInputProps } from 'react-native';
import { TextField } from '@/components/text-field';
import { getPostFieldMessage } from '../lib/post-field-message';
import type { PostFormValues } from '../lib/post-form-values';
import type { PostFieldName } from '../lib/validate-post-form';

type TextFieldName = Extract<
  PostFieldName,
  | 'title'
  | 'description'
  | 'workHours'
  | 'payFrom'
  | 'payTo'
  | 'payNote'
  | 'slots'
  | 'addressDetail'
  | 'phone'
  | 'zaloPhone'
  | 'facebookUrl'
>;

interface PostTextFieldProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<PostFormValues>;
  name: TextFieldName;
  label: string;
  isRequired?: boolean;
  helpText?: string;
}

// Ô chữ nối với biểu mẫu; lỗi lấy từ mã trường của schema chung.
export function PostTextField({ control, name, label, ...rest }: PostTextFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          label={label}
          value={field.value}
          onChangeText={field.onChange}
          errorText={getPostFieldMessage(fieldState.error?.message)}
          {...rest}
        />
      )}
    />
  );
}
