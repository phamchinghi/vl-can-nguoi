import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  MESSAGES,
  type ModerationActionInput,
  type ModerationDetail,
  type ModerationReason,
} from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { SkeletonJobDetail } from '@/components/skeleton-job-detail';
import { TopNav } from '@/components/top-nav';
import { DecisionBar } from '../components/decision-bar';
import { ReasonChips } from '../components/reason-chips';
import { ReviewContent } from '../components/review-content';
import { useDecide } from '../hooks/use-decide';
import { useModerationDetail } from '../hooks/use-moderation-detail';

interface ReviewBodyProps {
  detail: ModerationDetail;
  isBusy: boolean;
  onDecide: (input: ModerationActionInput) => void;
}

function ReviewBody({ detail, isBusy, onDecide }: ReviewBodyProps) {
  const [reason, setReason] = useState<ModerationReason | null>(null);
  return (
    <>
      <ReviewContent detail={detail} />
      <ReasonChips selected={reason} onSelect={setReason} />
      <DecisionBar
        decisions={detail.decisions}
        reason={reason}
        isBusy={isBusy}
        onDecide={onDecide}
      />
    </>
  );
}

// FN-16: xem một mục và chọn Duyệt / Khôi phục / Ẩn / Xóa / Bỏ qua.
export function ReviewScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const detail = useModerationDetail(id);
  const { decide, isBusy } = useDecide(id, router.back);
  return (
    <Screen topBar={<TopNav onBack={router.back} />}>
      {detail.hasError ? (
        <Button label={MESSAGES.common.retry} variant="secondary" onPress={detail.retry} />
      ) : null}
      {detail.isLoading ? <SkeletonJobDetail /> : null}
      {detail.data ? <ReviewBody detail={detail.data} isBusy={isBusy} onDecide={decide} /> : null}
    </Screen>
  );
}
