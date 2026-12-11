import { useCallback } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { useController, useWatch, type Control, type UseFormSetValue } from 'react-hook-form';
import { MESSAGES, defaultDuration, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { FieldLabel } from '@/components/field-label';
import { SegmentedControl, type SegmentOption } from '@/components/segmented-control';
import { COLORS, SPACING } from '@/theme/tokens';
import { durationOptions, type PostFormValues } from '../lib/post-form-values';

interface UrgentFieldProps {
  control: Control<PostFormValues>;
  setValue: UseFormSetValue<PostFormValues>;
}

const styles = StyleSheet.create({
  group: { gap: SPACING.xs },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  switchText: { flex: 1 },
});

const SWITCH_TRACK = { false: COLORS.border, true: COLORS.accent } as const;

function toOption(days: number): SegmentOption<number> {
  return { value: days, label: formatMessage(MESSAGES.post.durationDays, { count: days }) };
}

function useUrgentToggle({ control, setValue }: UrgentFieldProps) {
  const { field } = useController({ control, name: 'isUrgent' });
  const { onChange } = field;
  const toggle = useCallback(
    (next: boolean) => {
      onChange(next);
      setValue('durationDays', defaultDuration(next));
    },
    [onChange, setValue],
  );
  return { value: field.value, toggle };
}

export function UrgentField(props: UrgentFieldProps) {
  const { value, toggle } = useUrgentToggle(props);
  return (
    <View style={styles.switchRow}>
      <View style={styles.switchText}>
        <AppText variant="label">{MESSAGES.post.urgentTitle}</AppText>
        <AppText variant="caption" tone="muted">
          {MESSAGES.post.urgentHint}
        </AppText>
      </View>
      <Switch
        accessibilityLabel={MESSAGES.post.urgentTitle}
        value={value}
        trackColor={SWITCH_TRACK}
        onValueChange={toggle}
      />
    </View>
  );
}

// AC-03: Cần gấp thì chỉ còn lựa chọn 1–3 ngày.
export function DurationField({ control }: { control: Control<PostFormValues> }) {
  const isUrgent = useWatch({ control, name: 'isUrgent' });
  const { field } = useController({ control, name: 'durationDays' });
  return (
    <View style={styles.group}>
      <FieldLabel label={MESSAGES.post.fieldDuration} />
      <SegmentedControl
        options={durationOptions(isUrgent).map(toOption)}
        value={field.value}
        onChange={field.onChange}
      />
    </View>
  );
}
