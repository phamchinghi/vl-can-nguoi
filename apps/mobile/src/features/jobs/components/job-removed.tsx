import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { BIG_ICON, COLORS, SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.md },
  circle: {
    width: BIG_ICON.size,
    height: BIG_ICON.size,
    borderRadius: BIG_ICON.radius,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: { textAlign: 'center' },
});

// FN-10 A2: tin không tồn tại hoặc đã bị gỡ.
export function JobRemoved({ onGoHome }: { onGoHome: () => void }) {
  return (
    <View style={styles.center}>
      <View style={styles.circle}>
        <Icon name="ban" color={COLORS.muted} size={BIG_ICON.glyph} />
      </View>
      <AppText variant="cardTitle">{MESSAGES.job.removedTitle}</AppText>
      <AppText tone="muted" style={styles.hint}>
        {MESSAGES.job.removedHint}
      </AppText>
      <Button label={MESSAGES.job.goHome} onPress={onGoHome} />
    </View>
  );
}
