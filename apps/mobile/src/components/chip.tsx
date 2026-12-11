import { Pressable, StyleSheet } from 'react-native';
import { BORDER_WIDTH, COLORS, HIT_SLOP_MIN, RADIUS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

interface ChipProps {
  label: string;
  accessibilityLabel?: string;
  isSelected?: boolean;
  onPress?: () => void;
}

const styles = StyleSheet.create({
  base: {
    minHeight: HIT_SLOP_MIN,
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.pill,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  selected: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
});

export function Chip({ label, accessibilityLabel, isSelected = false, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={[styles.base, isSelected && styles.selected]}
    >
      <AppText tone={isSelected ? 'accent' : 'default'}>{label}</AppText>
    </Pressable>
  );
}
