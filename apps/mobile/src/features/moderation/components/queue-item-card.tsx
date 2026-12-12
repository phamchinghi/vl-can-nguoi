import { Pressable, StyleSheet, View } from 'react-native';
import {
  MESSAGES,
  formatMessage,
  ModerationGroup,
  type ModerationQueueItem,
} from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';

interface QueueItemCardProps {
  item: ModerationQueueItem;
  onOpen: (jobId: string) => void;
}

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xs,
    padding: SPACING.lg,
    borderRadius: RADIUS.card,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  late: { borderColor: COLORS.urgent },
  head: { flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.sm },
});

function tagText(item: ModerationQueueItem): string {
  const name = MESSAGES.moderation.group[item.group];
  if (item.group === ModerationGroup.Keyword && item.keyword) {
    return formatMessage(MESSAGES.moderation.keywordTag, { keyword: item.keyword });
  }
  if (item.reportCount === 0) return name;
  const reports = formatMessage(MESSAGES.moderation.reportsCount, { count: item.reportCount });
  return `${name} · ${reports}`;
}

function ownerLine(item: ModerationQueueItem): string {
  if (item.ownerViolations === 0) return item.ownerName;
  const violations = formatMessage(MESSAGES.moderation.ownerViolations, {
    count: item.ownerViolations,
  });
  return `${item.ownerName} · ${violations}`;
}

function CardHead({ item }: { item: ModerationQueueItem }) {
  const wait = formatMessage(MESSAGES.moderation.waitingHours, { count: item.waitingHours });
  return (
    <View style={styles.head}>
      <AppText variant="caption" tone={item.group === ModerationGroup.Scam ? 'urgent' : 'warn'}>
        {tagText(item)}
      </AppText>
      <AppText variant="caption" tone={item.isLate ? 'urgent' : 'muted'}>
        {wait}
      </AppText>
    </View>
  );
}

// FN-16: mục quá 24 giờ có viền và thời gian chờ màu đỏ.
export function QueueItemCard({ item, onOpen }: QueueItemCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={[styles.card, item.isLate ? styles.late : null]}
      onPress={() => onOpen(item.jobId)}
    >
      <CardHead item={item} />
      <AppText variant="cardTitle">{item.title}</AppText>
      <AppText variant="caption" tone="muted">
        {ownerLine(item)}
      </AppText>
    </Pressable>
  );
}
