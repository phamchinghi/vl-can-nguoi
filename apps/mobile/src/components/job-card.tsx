import { Pressable, StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

export interface JobCardData {
  id: string;
  title: string;
  payText: string;
  areaName: string;
  postedText: string;
  isUrgent: boolean;
  isVerified: boolean;
}

interface JobCardProps {
  job: JobCardData;
  onPress: (id: string) => void;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  badges: { flexDirection: 'row', gap: SPACING.sm },
  payBlock: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADIUS.control,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
});

function Badges({ job }: { job: JobCardData }) {
  if (!job.isUrgent && !job.isVerified) return null;
  return (
    <View style={styles.badges}>
      {job.isUrgent ? (
        <AppText variant="caption" tone="urgent">
          {MESSAGES.common.urgent}
        </AppText>
      ) : null}
      {job.isVerified ? (
        <AppText variant="caption" tone="accent">
          {MESSAGES.common.verified}
        </AppText>
      ) : null}
    </View>
  );
}

export function JobCard({ job, onPress }: JobCardProps) {
  return (
    <Pressable accessibilityRole="button" onPress={() => onPress(job.id)} style={styles.card}>
      <Badges job={job} />
      <AppText variant="cardTitle">{job.title}</AppText>
      <View style={styles.payBlock}>
        <AppText tone="accent">{job.payText}</AppText>
      </View>
      <AppText variant="caption" tone="muted">
        {formatMessage(MESSAGES.job.cardMeta, { area: job.areaName, posted: job.postedText })}
      </AppText>
    </Pressable>
  );
}
