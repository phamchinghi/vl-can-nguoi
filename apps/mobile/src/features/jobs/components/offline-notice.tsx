import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { formatClock } from '../lib/format-clock';

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.infoBg,
    borderRadius: RADIUS.control,
    padding: SPACING.lg,
    marginHorizontal: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  text: { flex: 1 },
});

// FN-08 A2: mất mạng thì vẫn hiện danh sách đã tải gần nhất.
export function OfflineNotice({ loadedAt }: { loadedAt: Date | null }) {
  const time = loadedAt ? formatClock(loadedAt) : '';
  return (
    <View style={styles.banner}>
      <Icon name="wifiOff" color={COLORS.text} />
      <AppText variant="caption" style={styles.text}>
        {formatMessage(MESSAGES.job.offlineShowingCached, { time })}
      </AppText>
    </View>
  );
}
