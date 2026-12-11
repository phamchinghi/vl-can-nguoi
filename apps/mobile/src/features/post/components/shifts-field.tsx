import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useController, type Control } from 'react-hook-form';
import { JobShift, MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { FieldLabel } from '@/components/field-label';
import { SPACING } from '@/theme/tokens';
import { getPostFieldMessage } from '../lib/post-field-message';
import type { PostFormValues } from '../lib/post-form-values';

const ALL_SHIFTS = Object.values(JobShift);

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

interface ShiftChipProps {
  shift: JobShift;
  isSelected: boolean;
  onToggle: (shift: JobShift) => void;
}

function ShiftChip({ shift, isSelected, onToggle }: ShiftChipProps) {
  return (
    <Chip
      label={MESSAGES.labels.shift[shift]}
      isSelected={isSelected}
      onPress={() => onToggle(shift)}
    />
  );
}

function toggleShift(current: JobShift[], shift: JobShift): JobShift[] {
  return current.includes(shift) ? current.filter((item) => item !== shift) : [...current, shift];
}

interface ShiftChipsProps {
  value: JobShift[];
  onChange: (next: JobShift[]) => void;
}

function ShiftChips({ value, onChange }: ShiftChipsProps) {
  const toggle = useCallback(
    (shift: JobShift) => onChange(toggleShift(value, shift)),
    [value, onChange],
  );
  return (
    <View style={styles.chips}>
      {ALL_SHIFTS.map((shift) => (
        <ShiftChip key={shift} shift={shift} isSelected={value.includes(shift)} onToggle={toggle} />
      ))}
    </View>
  );
}

export function ShiftsField({ control }: { control: Control<PostFormValues> }) {
  const { field, fieldState } = useController({ control, name: 'shifts' });
  return (
    <View style={styles.wrapper}>
      <FieldLabel label={MESSAGES.post.fieldShifts} isRequired />
      <ShiftChips value={field.value} onChange={field.onChange} />
      <AppText variant="caption" tone="urgent">
        {getPostFieldMessage(fieldState.error?.message)}
      </AppText>
    </View>
  );
}
