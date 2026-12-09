import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import {
  BORDER_WIDTH,
  COLORS,
  FONT_SIZE,
  LINE_HEIGHT,
  RADIUS,
  SELECTED_BORDER_WIDTH,
  SPACING,
} from '@/theme/tokens';

interface RoleOptionCardProps {
  emoji: string;
  title: string;
  hint: string;
  isSelected: boolean;
  onPress: () => void;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: SPACING.xl,
  },
  selected: {
    borderWidth: SELECTED_BORDER_WIDTH,
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentSoft,
  },
  emoji: { fontSize: FONT_SIZE.emoji, lineHeight: LINE_HEIGHT.emoji },
  text: { flex: 1, gap: SPACING.xs },
});

export function RoleOptionCard({ emoji, title, hint, isSelected, onPress }: RoleOptionCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={[styles.card, isSelected && styles.selected]}
    >
      <AppText style={styles.emoji}>{emoji}</AppText>
      <View style={styles.text}>
        <AppText variant="cardTitle">{title}</AppText>
        <AppText variant="caption" tone="muted">
          {hint}
        </AppText>
      </View>
    </Pressable>
  );
}
