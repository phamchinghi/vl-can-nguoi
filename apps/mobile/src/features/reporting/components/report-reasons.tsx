import { StyleSheet, View } from 'react-native';
import { MESSAGES, ReportReason } from '@can-nguoi/shared';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';

const REASONS = Object.values(ReportReason);

const styles = StyleSheet.create({ list: { gap: SPACING.sm } });

interface ReportReasonsProps {
  selected: ReportReason | null;
  onSelect: (reason: ReportReason) => void;
}

export function ReportReasons({ selected, onSelect }: ReportReasonsProps) {
  return (
    <View style={styles.list}>
      {REASONS.map((reason) => (
        <Chip
          key={reason}
          label={MESSAGES.labels.reportReason[reason]}
          isSelected={selected === reason}
          onPress={() => onSelect(reason)}
        />
      ))}
    </View>
  );
}
