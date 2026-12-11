import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { COLORS, SPACING } from '@/theme/tokens';
import { useShareJob } from '../hooks/use-share-job';

interface ShareJobButtonProps {
  jobId: string;
  label?: string;
}

const styles = StyleSheet.create({
  box: { gap: SPACING.xs },
  error: { color: COLORS.urgent },
});

export function ShareJobButton({ jobId, label = MESSAGES.share.button }: ShareJobButtonProps) {
  const { share, isSharing, hasError } = useShareJob(jobId);
  return (
    <View style={styles.box}>
      <Button label={label} variant="secondary" disabled={isSharing} onPress={share} />
      {hasError ? (
        <AppText variant="caption" style={styles.error}>
          {MESSAGES.share.shareFailed}
        </AppText>
      ) : null}
    </View>
  );
}
