import { useController, type Control } from 'react-hook-form';
import { SelectField } from '@/components/select-field';
import type { SelectOption } from '@/components/select-options-sheet';
import { getPostFieldMessage } from '../lib/post-field-message';
import type { PostFormValues } from '../lib/post-form-values';

interface PostSelectFieldProps {
  control: Control<PostFormValues>;
  name: 'categoryId' | 'areaId';
  label: string;
  placeholder: string;
  options: SelectOption[];
}

export function PostSelectField({ control, name, ...rest }: PostSelectFieldProps) {
  const { field, fieldState } = useController({ control, name });
  return (
    <SelectField
      {...rest}
      value={field.value}
      onChange={field.onChange}
      errorText={getPostFieldMessage(fieldState.error?.message)}
    />
  );
}
