import { StyleSheet, View } from 'react-native';
import { MESSAGES, type EmployerJobSummary } from '@can-nguoi/shared';
import { SkeletonJobList } from '@/components/skeleton-job-list';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import type { JobSheets } from '../hooks/use-job-sheets';
import type { MyJobsState } from '../hooks/use-my-jobs';
import { MyJobCard } from './my-job-card';

interface MyJobsListProps {
  state: MyJobsState;
  sheets: JobSheets;
  now: Date;
}

const styles = StyleSheet.create({ list: { gap: SPACING.lg } });

interface JobCardsProps {
  items: EmployerJobSummary[];
  sheets: JobSheets;
  now: Date;
}

function JobCards({ items, sheets, now }: JobCardsProps) {
  return (
    <View style={styles.list}>
      {items.map((job) => (
        <MyJobCard
          key={job.id}
          job={job}
          now={now}
          onOpenActions={sheets.open}
          onDelete={sheets.askDelete}
        />
      ))}
    </View>
  );
}

export function MyJobsList({ state, sheets, now }: MyJobsListProps) {
  if (state.hasError) {
    return <Button label={MESSAGES.common.retry} variant="secondary" onPress={state.retry} />;
  }
  if (state.isLoading) return <SkeletonJobList />;
  const items = state.data?.items ?? [];
  if (items.length === 0) return <AppText tone="muted">{MESSAGES.myJobs.empty}</AppText>;
  return <JobCards items={items} sheets={sheets} now={now} />;
}
