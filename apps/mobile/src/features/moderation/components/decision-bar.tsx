import { StyleSheet, View } from 'react-native';
import {
  MESSAGES,
  ModerationDecision,
  type ModerationActionInput,
  type ModerationReason,
} from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import { toDecisionInput } from '../lib/decision-input';

interface DecisionBarProps {
  decisions: ModerationDecision[];
  reason: ModerationReason | null;
  isBusy: boolean;
  onDecide: (input: ModerationActionInput) => void;
}

const styles = StyleSheet.create({ bar: { gap: SPACING.md } });

// AC-02: nút bị khóa khi Ẩn/Xóa mà chưa chọn lý do.
export function DecisionBar({ decisions, reason, isBusy, onDecide }: DecisionBarProps) {
  return (
    <View style={styles.bar}>
      {decisions.map((decision) => {
        const input = toDecisionInput(decision, reason);
        return (
          <Button
            key={decision}
            label={MESSAGES.moderation.decision[decision]}
            variant={decision === ModerationDecision.Delete ? 'danger' : 'secondary'}
            disabled={!input || isBusy}
            onPress={() => input && onDecide(input)}
          />
        );
      })}
    </View>
  );
}
