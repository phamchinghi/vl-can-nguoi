import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '@/components/app-text';
import {
  BORDER_WIDTH,
  COLORS,
  FONT_SIZE,
  RADIUS,
  SELECTED_BORDER_WIDTH,
  SPACING,
  LINE_HEIGHT,
} from '@/theme/tokens';

interface TemplateCardProps {
  id: string;
  icon: string;
  name: string;
  hint: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: SPACING.xs,
    padding: SPACING.lg,
    borderRadius: RADIUS.card,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  selected: { borderWidth: SELECTED_BORDER_WIDTH, borderColor: COLORS.accent },
  icon: { fontSize: FONT_SIZE.emoji, lineHeight: LINE_HEIGHT.emoji },
});

export function TemplateCard({ id, icon, name, hint, isSelected, onSelect }: TemplateCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      accessibilityState={{ selected: isSelected }}
      onPress={() => onSelect(id)}
      style={[styles.card, isSelected && styles.selected]}
    >
      <AppText style={styles.icon}>{icon}</AppText>
      <AppText variant="label">{name}</AppText>
      <AppText variant="caption" tone="muted">
        {hint}
      </AppText>
    </Pressable>
  );
}
