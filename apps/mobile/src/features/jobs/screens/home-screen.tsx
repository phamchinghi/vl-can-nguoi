import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { SkeletonJobList } from '@/components/skeleton-job-list';
import {
  NoResults,
  SearchHeader,
  hasAnyFilter,
  toSearchParams,
  useSearchFilters,
  useSearchSync,
} from '@/features/search';
import { COLORS } from '@/theme/tokens';
import { HomeAppBar } from '../components/home-app-bar';
import { JobList } from '../components/job-list';
import { JobListEmpty } from '../components/job-list-empty';
import { JobListError } from '../components/job-list-error';
import { OfflineNotice } from '../components/offline-notice';
import type { JobListState } from '../hooks/job-list-state';
import { useSaveableCards } from '../hooks/use-saveable-cards';
import { useJobList } from '../hooks/use-job-list';
import { useJobNavigation } from '../hooks/use-job-navigation';

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: COLORS.bg } });

interface HomeBodyProps {
  list: JobListState;
  isSearching: boolean;
  keyword: string;
}

function toCountLabel({ list, isSearching, keyword }: HomeBodyProps): string | null {
  if (list.total === 0) return null;
  if (!isSearching) return formatMessage(MESSAGES.job.openCount, { count: list.total });
  if (!keyword) return formatMessage(MESSAGES.search.results, { count: list.total });
  return formatMessage(MESSAGES.search.resultsForKeyword, { count: list.total, keyword });
}

function HomeBody(props: HomeBodyProps) {
  const { list, isSearching } = props;
  const { cards, toggleSave } = useSaveableCards(list.items);
  const { openJob } = useJobNavigation();
  if (list.isLoading) return <SkeletonJobList />;
  if (list.hasError) return <JobListError onRetry={list.refresh} />;
  return (
    <JobList
      cards={cards}
      countLabel={toCountLabel(props)}
      emptyState={isSearching ? <NoResults /> : <JobListEmpty />}
      isRefreshing={list.isRefreshing}
      isLoadingMore={list.isLoadingMore}
      onRefresh={list.refresh}
      onEndReached={list.loadMore}
      onOpenJob={openJob}
      onToggleSave={toggleSave}
    />
  );
}

export function HomeScreen() {
  useSearchSync();
  const { filters, isRestored } = useSearchFilters();
  const list = useJobList(toSearchParams(filters), isRestored);
  return (
    <SafeAreaView style={styles.screen}>
      <HomeAppBar />
      <SearchHeader />
      {list.isOffline ? <OfflineNotice loadedAt={list.loadedAt} /> : null}
      <HomeBody list={list} isSearching={hasAnyFilter(filters)} keyword={filters.q.trim()} />
    </SafeAreaView>
  );
}
