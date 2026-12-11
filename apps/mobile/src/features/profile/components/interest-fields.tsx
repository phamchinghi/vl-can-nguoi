import type { Control } from 'react-hook-form';
import { LIST_LIMITS, MESSAGES, type UpdateProfileInput } from '@can-nguoi/shared';
import { useAreas, useCategories } from '@/features/catalog';
import { InterestField } from './interest-field';

type FieldsProps = { control: Control<UpdateProfileInput> };

function CategoryInterest({ control }: FieldsProps) {
  const { categories } = useCategories();
  return (
    <InterestField
      control={control}
      name="interestCategoryIds"
      label={MESSAGES.profile.interestCategories}
      helpText={MESSAGES.profile.interestCategoriesHelp}
      options={categories.map((item) => ({ id: item.id, label: item.name }))}
      max={LIST_LIMITS.maxInterestCategories}
    />
  );
}

function AreaInterest({ control }: FieldsProps) {
  const { areas } = useAreas();
  return (
    <InterestField
      control={control}
      name="interestAreaIds"
      label={MESSAGES.profile.interestAreas}
      helpText={MESSAGES.profile.interestAreasHelp}
      options={areas.map((item) => ({ id: item.id, label: item.name }))}
      max={LIST_LIMITS.maxInterestAreas}
    />
  );
}

// Chỉ người tìm việc có ngành và khu vực quan tâm (FN-03).
export function InterestFields({ control }: FieldsProps) {
  return (
    <>
      <CategoryInterest control={control} />
      <AreaInterest control={control} />
    </>
  );
}
