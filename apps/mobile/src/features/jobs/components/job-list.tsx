import { FlatList, RefreshControl, StyleSheet } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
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
import { JobListEmpty } from './job-list-empty';

interface JobListProps {
  cards: JobCardData[];
  total: number;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  onOpenJob: (id: string) => void;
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

function CountHeader({ total }: { total: number }) {
  if (total === 0) return null;
  return (
    <AppText variant="caption" tone="muted" style={styles.count}>
      {formatMessage(MESSAGES.job.openCount, { count: total })}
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

export function JobList(props: JobListProps) {
  const { cards, total, isRefreshing, isLoadingMore, onRefresh, onEndReached, onOpenJob } = props;
  return (
    <FlatList
      testID={TEST_IDS.jobList}
      data={cards}
      keyExtractor={(card) => card.id}
      renderItem={({ item }) => <JobCard job={item} onPress={onOpenJob} />}
      ListHeaderComponent={<CountHeader total={total} />}
      ListEmptyComponent={<JobListEmpty />}
      ListFooterComponent={<LoadingMore isLoading={isLoadingMore} />}
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />
      }
      onEndReached={onEndReached}
      onEndReachedThreshold={END_REACHED_THRESHOLD}
      contentContainerStyle={styles.content}
    />
  );
}
