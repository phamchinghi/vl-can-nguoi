import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { COLORS } from '@/theme/tokens';
import { HomeAppBar } from '../components/home-app-bar';
import { JobList } from '../components/job-list';
import { JobListError } from '../components/job-list-error';
import { OfflineNotice } from '../components/offline-notice';
import type { JobListState } from '../hooks/job-list-state';
import { useJobCards } from '../hooks/use-job-cards';
import { useJobList } from '../hooks/use-job-list';
import { useJobNavigation } from '../hooks/use-job-navigation';

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: COLORS.bg } });

function HomeBody({ list }: { list: JobListState }) {
  const cards = useJobCards(list.items);
  const { openJob } = useJobNavigation();
  if (list.isLoading) return <AppText tone="muted">{MESSAGES.common.loading}</AppText>;
  if (list.hasError) return <JobListError onRetry={list.refresh} />;
  return (
    <JobList
      cards={cards}
      total={list.total}
      isRefreshing={list.isRefreshing}
      isLoadingMore={list.isLoadingMore}
      onRefresh={list.refresh}
      onEndReached={list.loadMore}
      onOpenJob={openJob}
    />
  );
}

export function HomeScreen() {
  const list = useJobList();
  return (
    <SafeAreaView style={styles.screen}>
      <HomeAppBar />
      {list.isOffline ? <OfflineNotice loadedAt={list.loadedAt} /> : null}
      <HomeBody list={list} />
    </SafeAreaView>
  );
}
