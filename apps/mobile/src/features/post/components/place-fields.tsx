import type { Control } from 'react-hook-form';
import { MESSAGES } from '@can-nguoi/shared';
import { useAreas } from '@/features/catalog';
import type { PostFormValues } from '../lib/post-form-values';
import { PostSelectField } from './post-select-field';
import { PostTextField } from './post-text-field';

const TO_OPTION = ({ id, name }: { id: string; name: string }) => ({ id, label: name });

export function PlaceFields({ control }: { control: Control<PostFormValues> }) {
  const { areas } = useAreas();
  return (
    <>
      <PostSelectField
        control={control}
        name="areaId"
        label={MESSAGES.post.fieldArea}
        placeholder={MESSAGES.auth.areaPlaceholder}
        options={areas.map(TO_OPTION)}
      />
      <PostTextField control={control} name="addressDetail" label={MESSAGES.post.fieldAddress} />
    </>
  );
}
