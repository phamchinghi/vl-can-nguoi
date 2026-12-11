import { useWatch, type Control } from 'react-hook-form';
import { FIELD_LIMITS, MESSAGES, formatMessage } from '@can-nguoi/shared';
import type { PostFormValues } from '../lib/post-form-values';
import { PostTextField } from './post-text-field';

export function TitleField({ control }: { control: Control<PostFormValues> }) {
  const title = useWatch({ control, name: 'title' });
  const counter = formatMessage(MESSAGES.post.counter, {
    count: title.length,
    max: FIELD_LIMITS.jobTitle.max,
  });
  return (
    <PostTextField
      control={control}
      name="title"
      label={MESSAGES.post.fieldTitle}
      isRequired
      helpText={counter}
    />
  );
}

export function DescriptionField({ control }: { control: Control<PostFormValues> }) {
  return (
    <PostTextField
      control={control}
      name="description"
      label={MESSAGES.post.fieldDescription}
      multiline
      textAlignVertical="top"
    />
  );
}

export function WorkHoursField({ control }: { control: Control<PostFormValues> }) {
  return <PostTextField control={control} name="workHours" label={MESSAGES.post.fieldWorkHours} />;
}
