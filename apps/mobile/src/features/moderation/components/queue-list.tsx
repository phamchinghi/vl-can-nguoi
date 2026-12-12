import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { SkeletonJobList } from '@/components/skeleton-job-list';
import { SPACING } from '@/theme/tokens';
import type { QueueState } from '../hooks/use-moderation-queue';
import { QueueItemCard } from './queue-item-card';

interface QueueListProps {
  state: QueueState;
  onOpen: (jobId: string) => void;
}

const styles = StyleSheet.create({ list: { gap: SPACING.lg } });

export function QueueList({ state, onOpen }: QueueListProps) {
  if (state.hasError) {
    return <Button label={MESSAGES.common.retry} variant="secondary" onPress={state.retry} />;
  }
  if (state.isLoading) return <SkeletonJobList />;
  const items = (state.data?.items ?? []).filter((i) => !state.filter || i.group === state.filter);
  if (items.length === 0) return <AppText tone="muted">{MESSAGES.moderation.queueEmpty}</AppText>;
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <QueueItemCard key={item.jobId} item={item} onOpen={onOpen} />
      ))}
    </View>
  );
}
