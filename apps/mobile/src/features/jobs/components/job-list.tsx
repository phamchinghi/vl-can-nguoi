import type { ReactElement } from 'react';
import { FlatList, RefreshControl, StyleSheet } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { TEST_IDS } from '@/constants/test-ids';
import { JobCard, type JobCardData } from '@/components/job-card';
import {
  COLORS,
  END_REACHED_THRESHOLD,
  LIST_BOTTOM_PADDING,
  LIST_GAP,
  SPACING,
} from '@/theme/tokens';

interface JobListProps {
  cards: JobCardData[];
  countLabel: string | null;
  emptyState: ReactElement;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  onOpenJob: (id: string) => void;
  onToggleSave?: (id: string) => void;
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: LIST_GAP,
    paddingHorizontal: SPACING.xl,
    paddingBottom: LIST_BOTTOM_PADDING,
  },
  count: { paddingBottom: SPACING.sm },
});

function CountHeader({ label }: { label: string | null }) {
  if (!label) return null;
  return (
    <AppText variant="caption" tone="muted" style={styles.count}>
      {label}
    </AppText>
  );
}

function LoadingMore({ isLoading }: { isLoading: boolean }) {
  if (!isLoading) return null;
  return (
    <AppText variant="caption" tone="muted">
      {MESSAGES.job.loadingMore}
    </AppText>
  );
}

function ListRefresh({
  isRefreshing,
  onRefresh,
}: Pick<JobListProps, 'isRefreshing' | 'onRefresh'>) {
  return (
    <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />
  );
}

export function JobList(props: JobListProps) {
  return (
    <FlatList
      testID={TEST_IDS.jobList}
      data={props.cards}
      keyExtractor={(card) => card.id}
      renderItem={({ item }) => (
        <JobCard job={item} onPress={props.onOpenJob} onToggleSave={props.onToggleSave} />
      )}
      ListHeaderComponent={<CountHeader label={props.countLabel} />}
      ListEmptyComponent={props.emptyState}
      ListFooterComponent={<LoadingMore isLoading={props.isLoadingMore} />}
      refreshControl={<ListRefresh isRefreshing={props.isRefreshing} onRefresh={props.onRefresh} />}
      onEndReached={props.onEndReached}
      onEndReachedThreshold={END_REACHED_THRESHOLD}
      contentContainerStyle={styles.content}
    />
  );
}
