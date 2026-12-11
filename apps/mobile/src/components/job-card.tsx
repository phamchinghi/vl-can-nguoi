import type { IconName } from '@/constants/icon-paths';
import { Pressable, StyleSheet, View } from 'react-native';
import { BORDER_WIDTH, COLORS, ICON_SIZE, RADIUS, SPACING, STOPPED_OPACITY } from '@/theme/tokens';
import { AppText } from './app-text';
import { Icon } from './icon';
import { JobBadges } from './job-badges';
import { SaveIconButton } from './save-icon-button';

export interface JobCardData {
  id: string;
  title: string;
  shopName: string;
  payText: string;
  shiftText: string;
  areaName: string;
  slotsText: string;
  postedText: string;
  isUrgent: boolean;
  isVerified: boolean;
  isSaved?: boolean;
  isStopped?: boolean;
}

interface JobCardProps {
  job: JobCardData;
  onPress?: (id: string) => void;
  onToggleSave?: (id: string) => void;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  pay: { marginTop: SPACING.sm },
  stopped: { opacity: STOPPED_OPACITY },
  meta: { flexDirection: 'row', flexWrap: 'wrap', columnGap: SPACING.lg, rowGap: SPACING.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  foot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: COLORS.border,
  },
});

function MetaItem({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.metaItem}>
      <Icon name={icon} color={COLORS.muted} size={ICON_SIZE.meta} />
      <AppText variant="caption" tone="muted">
        {text}
      </AppText>
    </View>
  );
}

function JobMeta({ job }: { job: JobCardData }) {
  return (
    <View style={styles.meta}>
      <MetaItem icon="clock" text={job.shiftText} />
      <MetaItem icon="pin" text={job.areaName} />
      <MetaItem icon="users" text={job.slotsText} />
    </View>
  );
}

function JobFoot({ job, onToggleSave }: { job: JobCardData; onToggleSave?: (id: string) => void }) {
  return (
    <View style={styles.foot}>
      <AppText variant="caption" tone="muted">
        {job.postedText}
      </AppText>
      <SaveIconButton
        isSaved={job.isSaved ?? false}
        onPress={onToggleSave ? () => onToggleSave(job.id) : undefined}
      />
    </View>
  );
}

function JobSummary({ job }: { job: JobCardData }) {
  return (
    <>
      <JobBadges
        isUrgent={job.isUrgent}
        isVerified={job.isVerified}
        isStopped={job.isStopped ?? false}
      />
      <AppText variant="cardTitle" numberOfLines={2}>
        {job.title}
      </AppText>
      <AppText variant="caption" tone="muted" numberOfLines={1}>
        {job.shopName}
      </AppText>
      <AppText tone="accent" style={styles.pay}>
        {job.payText}
      </AppText>
    </>
  );
}

export function JobCard({ job, onPress, onToggleSave }: JobCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!onPress}
      onPress={() => onPress?.(job.id)}
      style={[styles.card, job.isStopped ? styles.stopped : null]}
    >
      <JobSummary job={job} />
      <JobMeta job={job} />
      <JobFoot job={job} onToggleSave={onToggleSave} />
    </Pressable>
  );
}
