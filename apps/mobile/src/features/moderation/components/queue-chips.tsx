import { ScrollView, StyleSheet } from 'react-native';
import { MESSAGES, formatMessage, ModerationGroup, type ModerationQueue } from '@can-nguoi/shared';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';
import type { QueueFilter } from '../hooks/use-moderation-queue';

const GROUPS = Object.values(ModerationGroup);

interface QueueChipsProps {
  queue: ModerationQueue | undefined;
  filter: QueueFilter;
  onSelect: (filter: QueueFilter) => void;
}

const styles = StyleSheet.create({ row: { gap: SPACING.sm } });

function label(name: string, count: number): string {
  return formatMessage(MESSAGES.moderation.chipLabel, { name, count });
}

function GroupChips({ queue, filter, onSelect }: QueueChipsProps) {
  return (
    <>
      {GROUPS.map((group) => (
        <Chip
          key={group}
          label={label(MESSAGES.moderation.group[group], queue?.counts[group] ?? 0)}
          isSelected={filter === group}
          onPress={() => onSelect(group)}
        />
      ))}
    </>
  );
}

export function QueueChips(props: QueueChipsProps) {
  const { queue, filter, onSelect } = props;
  const allLabel = label(MESSAGES.moderation.filterAll, queue?.total ?? 0);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      <Chip label={allLabel} isSelected={filter === null} onPress={() => onSelect(null)} />
      <GroupChips {...props} />
    </ScrollView>
  );
}
