import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { BADGE_PADDING_Y, BADGE_RADIUS, COLORS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

interface JobBadgesProps {
  isUrgent: boolean;
  isVerified: boolean;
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
});

function Badge({ text, tone }: { text: string; tone: 'urgent' | 'accent' }) {
  return (
    <View style={[styles.badge, tone === 'urgent' ? styles.urgent : styles.verified]}>
      <AppText variant="caption" tone={tone}>
        {text}
      </AppText>
    </View>
  );
}

export function JobBadges({ isUrgent, isVerified }: JobBadgesProps) {
  if (!isUrgent && !isVerified) return null;
  return (
    <View style={styles.row}>
      {isUrgent ? <Badge text={MESSAGES.common.urgent} tone="urgent" /> : null}
      {isVerified ? <Badge text={MESSAGES.common.verified} tone="accent" /> : null}
    </View>
  );
}
