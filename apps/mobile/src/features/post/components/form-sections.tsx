import type { Control, UseFormSetValue } from 'react-hook-form';
import { MESSAGES } from '@can-nguoi/shared';
import type { PostFormValues } from '../lib/post-form-values';
import { useCatalogOptions } from '../hooks/use-catalog-options';
import { ConsentField, ContactFields } from './contact-consent-fields';
import { FieldAnchor } from './field-anchor';
import { PayAmountFields, PayTypeField } from './pay-fields';
import { PlaceFields } from './place-fields';
import { PostSelectField } from './post-select-field';
import { ShiftsField } from './shifts-field';
import { SlotsField, StartDateField } from './slots-start-fields';
import { DescriptionField, TitleField, WorkHoursField } from './text-fields';
import { DurationField, UrgentField } from './urgent-duration-fields';

interface SectionProps {
  control: Control<PostFormValues>;
}

function CategoryField({ control }: SectionProps) {
  const categories = useCatalogOptions();
  return (
    <FieldAnchor name="categoryId">
      <PostSelectField
        control={control}
        name="categoryId"
        label={MESSAGES.post.fieldCategory}
        placeholder={MESSAGES.post.fieldCategory}
        options={categories}
      />
    </FieldAnchor>
  );
}

export function BasicSection({ control }: SectionProps) {
  return (
    <>
      <FieldAnchor name="title">
        <TitleField control={control} />
      </FieldAnchor>
      <CategoryField control={control} />
      <FieldAnchor name="shifts">
        <ShiftsField control={control} />
      </FieldAnchor>
    </>
  );
}

export function PaySection({ control }: SectionProps) {
  return (
    <>
      <FieldAnchor name="payType">
        <PayTypeField control={control} />
      </FieldAnchor>
      <FieldAnchor name="payFrom">
        <PayAmountFields control={control} />
      </FieldAnchor>
      <FieldAnchor name="slots">
        <SlotsField control={control} />
      </FieldAnchor>
      <FieldAnchor name="startOffset">
        <StartDateField control={control} />
      </FieldAnchor>
    </>
  );
}

export function DetailSection({ control }: SectionProps) {
  return (
    <>
      <FieldAnchor name="areaId">
        <PlaceFields control={control} />
      </FieldAnchor>
      <FieldAnchor name="description">
        <DescriptionField control={control} />
      </FieldAnchor>
      <FieldAnchor name="workHours">
        <WorkHoursField control={control} />
      </FieldAnchor>
    </>
  );
}

interface OptionsProps extends SectionProps {
  setValue: UseFormSetValue<PostFormValues>;
}

export function OptionsSection({ control, setValue }: OptionsProps) {
  return (
    <>
      <UrgentField control={control} setValue={setValue} />
      <FieldAnchor name="durationDays">
        <DurationField control={control} />
      </FieldAnchor>
      <FieldAnchor name="phone">
        <ContactFields control={control} />
      </FieldAnchor>
      <FieldAnchor name="isConsentGiven">
        <ConsentField control={control} />
      </FieldAnchor>
    </>
  );
}
