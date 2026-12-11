import { StyleSheet, View } from 'react-native';
import { Controller, type Control } from 'react-hook-form';
import { MESSAGES } from '@can-nguoi/shared';
import { FieldLabel } from '@/components/field-label';
import { SegmentedControl, type SegmentOption } from '@/components/segmented-control';
import { START_DATE_OFFSETS } from '@/constants/post';
import { SPACING } from '@/theme/tokens';
import type { PostFormValues } from '../lib/post-form-values';
import { PostTextField } from './post-text-field';

const START_LABELS = [
  MESSAGES.post.startToday,
  MESSAGES.post.startTomorrow,
  MESSAGES.post.startDayAfter,
] as const;

const START_OPTIONS: SegmentOption<number>[] = START_DATE_OFFSETS.map((value, index) => ({
  value,
  label: START_LABELS[index] ?? '',
}));

const styles = StyleSheet.create({ group: { gap: SPACING.xs } });

export function SlotsField({ control }: { control: Control<PostFormValues> }) {
  return (
    <PostTextField
      control={control}
      name="slots"
      label={MESSAGES.post.fieldSlots}
      isRequired
      keyboardType="number-pad"
    />
  );
}

export function StartDateField({ control }: { control: Control<PostFormValues> }) {
  return (
    <Controller
      control={control}
      name="startOffset"
      render={({ field }) => (
        <View style={styles.group}>
          <FieldLabel label={MESSAGES.post.fieldStartDate} isRequired />
          <SegmentedControl options={START_OPTIONS} value={field.value} onChange={field.onChange} />
        </View>
      )}
    />
  );
}
