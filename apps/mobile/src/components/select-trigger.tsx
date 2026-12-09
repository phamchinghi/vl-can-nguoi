import { Pressable, StyleSheet } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { BORDER_WIDTH, COLORS, INPUT_HEIGHT, RADIUS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

interface SelectTriggerProps {
  label: string;
  text: string;
  isPlaceholder: boolean;
  onPress: () => void;
}

const styles = StyleSheet.create({
  field: {
    height: INPUT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    paddingHorizontal: SPACING.lg,
  },
});

export function SelectTrigger({ label, text, isPlaceholder, onPress }: SelectTriggerProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.field}
    >
      <AppText tone={isPlaceholder ? 'muted' : 'default'}>{text}</AppText>
      {isPlaceholder ? null : (
        <AppText variant="caption" tone="muted">
          {MESSAGES.auth.change}
        </AppText>
      )}
    </Pressable>
  );
}
