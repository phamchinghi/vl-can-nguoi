import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CHECKBOX, COLORS, HIT_SLOP, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';
import { Icon } from './icon';

interface CheckboxProps {
  label: ReactNode;
  isChecked: boolean;
  onToggle: (next: boolean) => void;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.md },
  box: {
    width: CHECKBOX.size,
    height: CHECKBOX.size,
    borderRadius: CHECKBOX.radius,
    borderWidth: CHECKBOX.borderWidth,
    borderColor: COLORS.checkboxBorder,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  label: { flex: 1 },
});

export function Checkbox({ label, isChecked, onToggle }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isChecked }}
      onPress={() => onToggle(!isChecked)}
      hitSlop={HIT_SLOP}
      style={styles.row}
    >
      <View style={[styles.box, isChecked && styles.checked]}>
        {isChecked ? <Icon name="check" color={COLORS.onAccent} /> : null}
      </View>
      <AppText variant="subtitle" style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}
