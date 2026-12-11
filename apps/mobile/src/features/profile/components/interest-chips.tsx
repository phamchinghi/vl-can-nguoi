import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';
import { toggleId } from '../lib/profile-form';

export interface InterestChipsProps {
  label: string;
  helpText: string;
  options: { id: string; label: string }[];
  selected: string[];
  max: number;
  onChange: (ids: string[]) => void;
}

const styles = StyleSheet.create({
  block: { gap: SPACING.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

function ChipRow({
  options,
  selected,
  max,
  onChange,
}: Omit<InterestChipsProps, 'label' | 'helpText'>) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Chip
          key={option.id}
          label={option.label}
          isSelected={selected.includes(option.id)}
          onPress={() => onChange(toggleId(selected, option.id, max))}
        />
      ))}
    </View>
  );
}

// Chọn nhiều, tối đa `max`; chọn thêm khi đã đủ thì bỏ qua.
export function InterestChips({ label, helpText, ...rest }: InterestChipsProps) {
  return (
    <View style={styles.block}>
      <AppText variant="cardTitle">{label}</AppText>
      <AppText variant="caption" tone="muted">
        {helpText}
      </AppText>
      <ChipRow {...rest} />
    </View>
  );
}
