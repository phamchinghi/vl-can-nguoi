import { Pressable, StyleSheet, View } from 'react-native';
import { BORDER_WIDTH, COLORS, RADIUS, SEGMENT_HEIGHT } from '@/theme/tokens';
import { AppText } from './app-text';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string | number> {
  options: readonly SegmentOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    overflow: 'hidden',
  },
  segment: {
    flex: 1,
    height: SEGMENT_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  selected: { backgroundColor: COLORS.accentSoft },
});

interface SegmentProps<T extends string | number> {
  option: SegmentOption<T>;
  isSelected: boolean;
  onChange: (value: T) => void;
}

function Segment<T extends string | number>({ option, isSelected, onChange }: SegmentProps<T>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={() => onChange(option.value)}
      style={[styles.segment, isSelected && styles.selected]}
    >
      <AppText tone={isSelected ? 'accent' : 'default'}>{option.label}</AppText>
    </Pressable>
  );
}

// Bản mẫu .seg: các lựa chọn loại trừ nhau nằm cạnh nhau.
export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Segment
          key={option.value}
          option={option}
          isSelected={option.value === value}
          onChange={onChange}
        />
      ))}
    </View>
  );
}
