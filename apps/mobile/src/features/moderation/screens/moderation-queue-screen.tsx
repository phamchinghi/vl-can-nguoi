import { useRouter } from 'expo-router';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { PageTitle } from '@/components/page-title';
import { Screen } from '@/components/screen';
import { ROUTES } from '@/constants/routes';
import { QueueChips } from '../components/queue-chips';
import { QueueList } from '../components/queue-list';
import { useModerationQueue } from '../hooks/use-moderation-queue';

// FN-16: hàng chờ kiểm duyệt, xếp theo mức nghiêm trọng, có lọc theo nhóm.
export function ModerationQueueScreen() {
  const router = useRouter();
  const state = useModerationQueue();
  const total = state.data?.total ?? 0;
  return (
    <Screen>
      <PageTitle title={MESSAGES.moderation.queueTitle}>
        {formatMessage(MESSAGES.moderation.summary, { count: total })}
      </PageTitle>
      <QueueChips queue={state.data} filter={state.filter} onSelect={state.setFilter} />
      <QueueList state={state} onOpen={(id) => router.push(ROUTES.review(id) as never)} />
    </Screen>
  );
}
