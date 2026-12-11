import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { BADGE_PADDING_Y, BADGE_RADIUS, COLORS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

interface JobBadgesProps {
  isUrgent: boolean;
  isVerified: boolean;
  isStopped?: boolean;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.xs },
  badge: {
    borderRadius: BADGE_RADIUS,
    paddingHorizontal: SPACING.sm,
    paddingVertical: BADGE_PADDING_Y,
  },
  urgent: { backgroundColor: COLORS.urgentSoft },
  verified: { backgroundColor: COLORS.accentSoft },
  stopped: { backgroundColor: COLORS.infoBg },
});

const BADGE_BACKGROUND = {
  urgent: styles.urgent,
  accent: styles.verified,
  muted: styles.stopped,
} as const;

function Badge({ text, tone }: { text: string; tone: 'urgent' | 'accent' | 'muted' }) {
  return (
    <View style={[styles.badge, BADGE_BACKGROUND[tone]]}>
      <AppText variant="caption" tone={tone}>
        {text}
      </AppText>
    </View>
  );
}

export function JobBadges({ isUrgent, isVerified, isStopped = false }: JobBadgesProps) {
  if (!isUrgent && !isVerified && !isStopped) return null;
  return (
    <View style={styles.row}>
      {isUrgent ? <Badge text={MESSAGES.common.urgent} tone="urgent" /> : null}
      {isVerified ? <Badge text={MESSAGES.common.verified} tone="accent" /> : null}
      {isStopped ? <Badge text={MESSAGES.saved.stopped} tone="muted" /> : null}
    </View>
  );
}
