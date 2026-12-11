import { StyleSheet, View } from 'react-native';
import { JobStatus, MESSAGES, formatMessage, type EmployerJobSummary } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { describeExpiry } from '../lib/job-expiry-text';
import { HiddenJobNotice } from './hidden-job-notice';

interface MyJobCardProps {
  job: EmployerJobSummary;
  now: Date;
  onOpenActions: (job: EmployerJobSummary) => void;
  onDelete: (job: EmployerJobSummary) => void;
}

const styles = StyleSheet.create({
  card: {
    gap: SPACING.sm,
    padding: SPACING.lg,
    borderRadius: RADIUS.card,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  meta: { flexDirection: 'row', gap: SPACING.lg },
  foot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});

function statusLabel(job: EmployerJobSummary): string {
  return job.isUrgent && job.status === JobStatus.Active
    ? MESSAGES.common.urgent
    : MESSAGES.myJobs.tabs[job.status as keyof typeof MESSAGES.myJobs.tabs];
}

function CardFoot({ job, now, onOpenActions }: Omit<MyJobCardProps, 'onDelete'>) {
  const expiry = describeExpiry(job.status, job.expiresAt, now);
  return (
    <View style={styles.foot}>
      <AppText variant="caption" tone="muted">
        {expiry}
      </AppText>
      <Button
        label={MESSAGES.myJobs.manage}
        variant="secondary"
        onPress={() => onOpenActions(job)}
      />
    </View>
  );
}

function CardMeta({ job }: { job: EmployerJobSummary }) {
  return (
    <View style={styles.meta}>
      <AppText variant="caption" tone="muted">
        {formatMessage(MESSAGES.myJobs.views, { count: job.viewCount })}
      </AppText>
      <AppText variant="caption" tone="muted">
        {formatMessage(MESSAGES.myJobs.contacts, { count: job.contactClickCount })}
      </AppText>
    </View>
  );
}

export function MyJobCard({ job, now, onOpenActions, onDelete }: MyJobCardProps) {
  const isHidden = job.status === JobStatus.Hidden;
  return (
    <View style={styles.card}>
      <AppText variant="caption" tone={job.isUrgent ? 'urgent' : 'accent'}>
        {statusLabel(job)}
      </AppText>
      <AppText variant="cardTitle">{job.title}</AppText>
      <CardMeta job={job} />
      {isHidden ? (
        <HiddenJobNotice reason={job.hiddenReason} onDelete={() => onDelete(job)} />
      ) : (
        <CardFoot job={job} now={now} onOpenActions={onOpenActions} />
      )}
    </View>
  );
}
