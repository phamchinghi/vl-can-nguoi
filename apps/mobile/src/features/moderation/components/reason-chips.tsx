import { StyleSheet, View } from 'react-native';
import { MESSAGES, ModerationReason } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';

const REASONS = Object.values(ModerationReason);

interface ReasonChipsProps {
  selected: ModerationReason | null;
  onSelect: (reason: ModerationReason) => void;
}

const styles = StyleSheet.create({
  wrap: { gap: SPACING.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

export function ReasonChips({ selected, onSelect }: ReasonChipsProps) {
  return (
    <View style={styles.wrap}>
      <AppText variant="caption" tone="muted">
        {MESSAGES.moderation.reasonLabel}
      </AppText>
      <View style={styles.row}>
        {REASONS.map((reason) => (
          <Chip
            key={reason}
            label={MESSAGES.moderation.reason[reason]}
            isSelected={selected === reason}
            onPress={() => onSelect(reason)}
          />
        ))}
      </View>
    </View>
  );
}
