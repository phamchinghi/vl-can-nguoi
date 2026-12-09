import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { BIG_ICON, SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.lg },
});

export function JobListError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.center}>
      <AppText variant="cardTitle">{MESSAGES.job.listLoadFailed}</AppText>
      <Button label={MESSAGES.common.retry} variant="secondary" onPress={onRetry} />
    </View>
  );
}
