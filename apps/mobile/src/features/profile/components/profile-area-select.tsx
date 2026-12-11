import { Controller, type Control } from 'react-hook-form';
import { MESSAGES, type UpdateProfileInput } from '@can-nguoi/shared';
import { SelectField } from '@/components/select-field';
import { useAreas } from '@/features/catalog';

export function ProfileAreaSelect({ control }: { control: Control<UpdateProfileInput> }) {
  const { areas } = useAreas();
  const options = areas.map((area) => ({ id: area.id, label: area.name }));
  return (
    <Controller
      control={control}
      name="areaId"
      render={({ field }) => (
        <SelectField
          label={MESSAGES.auth.areaLabel}
          placeholder={MESSAGES.auth.areaPlaceholder}
          options={options}
          value={field.value}
          onChange={field.onChange}
        />
      )}
    />
  );
}
