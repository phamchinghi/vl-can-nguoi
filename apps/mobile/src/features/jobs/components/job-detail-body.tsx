import { StyleSheet, View } from 'react-native';
import { MESSAGES, type JobDetail } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { JobBadges } from '@/components/job-badges';
import { SPACING } from '@/theme/tokens';
import type { JobDetailView } from '../lib/to-job-detail-view';
import { JobFacts } from './job-facts';
import { PayBox } from './pay-box';
import { SafetyNotice } from './safety-notice';

interface JobDetailBodyProps {
  job: JobDetail;
  view: JobDetailView;
}

const styles = StyleSheet.create({
  body: { gap: SPACING.lg },
  group: { gap: SPACING.xs },
});

function Description({ text }: { text: string }) {
  return (
    <View style={styles.group}>
      <AppText variant="caption" tone="muted">
        {MESSAGES.job.descriptionHeading}
      </AppText>
      <AppText>{text}</AppText>
    </View>
  );
}

function Heading({ job, view }: JobDetailBodyProps) {
  return (
    <View style={styles.group}>
      <JobBadges isUrgent={job.isUrgent} isVerified={job.isEmployerVerified} />
      <AppText variant="screenTitle">{view.title}</AppText>
      <AppText tone="muted">{view.employerName}</AppText>
      {view.expiryText ? (
        <AppText variant="caption" tone="muted">
          {view.expiryText}
        </AppText>
      ) : null}
    </View>
  );
}

export function JobDetailBody({ job, view }: JobDetailBodyProps) {
  return (
    <View style={styles.body}>
      <Heading job={job} view={view} />
      <PayBox payText={view.payText} payNote={view.payNote} />
      <JobFacts facts={view.facts} />
      {view.description ? <Description text={view.description} /> : null}
      {job.isRecruiting ? <SafetyNotice /> : null}
    </View>
  );
}
