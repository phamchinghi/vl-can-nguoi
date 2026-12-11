import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { StepIndicator } from '@/components/step-indicator';
import { POST_STEP } from '@/constants/post';
import { SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({ header: { gap: SPACING.sm } });

export function PostStepHeader({ step }: { step: number }) {
  const label = formatMessage(MESSAGES.post.stepOf, { current: step, total: POST_STEP.total });
  return (
    <View style={styles.header}>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
      <StepIndicator current={step} total={POST_STEP.total} />
    </View>
  );
}
