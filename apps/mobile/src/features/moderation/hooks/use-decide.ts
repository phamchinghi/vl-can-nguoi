import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { ModerationActionInput } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useToastStore } from '@/store/toast-store';
import { submitDecision } from '../lib/submit-decision';

export interface Decider {
  decide: (input: ModerationActionInput) => Promise<void>;
  isBusy: boolean;
}

export function useDecide(jobId: string, onDone: () => void): Decider {
  const { api } = useServices();
  const queryClient = useQueryClient();
  const show = useToastStore((state) => state.show);
  const [isBusy, setIsBusy] = useState(false);
  // Mục vừa xử lý rời hàng chờ nên chi tiết của nó sẽ 404: bỏ đi thay vì làm mới.
  const refresh = useCallback(async () => {
    queryClient.removeQueries({ queryKey: QUERY_KEYS.moderation.detail(jobId) });
    await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.moderation.queue });
  }, [queryClient, jobId]);
  const decide = useCallback(
    async (input: ModerationActionInput) => {
      setIsBusy(true);
      await submitDecision({ api, refresh, show, onDone }, jobId, input);
      setIsBusy(false);
    },
    [api, refresh, show, onDone, jobId],
  );
  return { decide, isBusy };
}
