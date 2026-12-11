import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage, type SavedJobItem } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { SkeletonJobList } from '@/components/skeleton-job-list';
import { JobList, toJobCard, useNow } from '@/features/jobs';
import { SPACING } from '@/theme/tokens';
import { useSaveToggle } from '../hooks/use-save-toggle';
import { useSavedList, type SavedListState } from '../hooks/use-saved-list';
import { SavedEmpty } from './saved-empty';

const NOTHING = (): void => undefined;
const styles = StyleSheet.create({
  fill: { flex: 1 },
  clear: { paddingHorizontal: SPACING.xl, paddingBottom: SPACING.sm },
});

function toSavedCards(items: SavedJobItem[], now: Date) {
  return items.map((item) => ({
    ...toJobCard(item, now),
    isSaved: true,
    isStopped: !item.isRecruiting,
  }));
}

function ClearStopped({ onClear }: { onClear: () => Promise<void> }) {
  return (
    <View style={styles.clear}>
      <Button label={MESSAGES.saved.clearStopped} variant="secondary" onPress={onClear} />
    </View>
  );
}

function useSavedCards(items: SavedJobItem[]) {
  const now = useNow();
  const { toggle } = useSaveToggle();
  const cards = useMemo(() => toSavedCards(items, now), [items, now]);
  return { cards, toggle };
}

function countText(total: number): string | null {
  return total ? formatMessage(MESSAGES.saved.countLabel, { count: total }) : null;
}

interface SavedBodyProps {
  list: SavedListState;
  onOpenJob: (id: string) => void;
}

function SavedBody({ list, onOpenJob }: SavedBodyProps) {
  const { cards, toggle } = useSavedCards(list.items);
  return (
    <View style={styles.fill}>
      {list.hasStopped ? <ClearStopped onClear={list.clearStopped} /> : null}
      <JobList
        cards={cards}
        countLabel={countText(cards.length)}
        emptyState={<SavedEmpty />}
        isRefreshing={false}
        isLoadingMore={false}
        onRefresh={list.refresh}
        onEndReached={NOTHING}
        onOpenJob={onOpenJob}
        onToggleSave={toggle}
      />
    </View>
  );
}

export function SavedList({ onOpenJob }: { onOpenJob: (id: string) => void }) {
  const list = useSavedList();
  if (list.isLoading) return <SkeletonJobList />;
  return <SavedBody list={list} onOpenJob={onOpenJob} />;
}
