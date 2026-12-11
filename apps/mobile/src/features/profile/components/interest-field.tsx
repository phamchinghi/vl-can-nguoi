import { Controller, type Control } from 'react-hook-form';
import type { UpdateProfileInput } from '@can-nguoi/shared';
import { InterestChips, type InterestChipsProps } from './interest-chips';

type InterestName = 'interestCategoryIds' | 'interestAreaIds';

interface InterestFieldProps extends Omit<InterestChipsProps, 'selected' | 'onChange'> {
  control: Control<UpdateProfileInput>;
  name: InterestName;
}

export function InterestField({ control, name, ...chips }: InterestFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <InterestChips {...chips} selected={field.value} onChange={field.onChange} />
      )}
    />
  );
}
