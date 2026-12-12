import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { ModerationGroup, ModerationQueue } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchQueue } from '../api/moderation-api';

export type QueueFilter = ModerationGroup | null;

export interface QueueState {
  filter: QueueFilter;
  setFilter: (filter: QueueFilter) => void;
  data: ModerationQueue | undefined;
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

// Hàng chờ luôn hỏi lại máy chủ khi mở để thấy mục mới nhất.
export function useModerationQueue(): QueueState {
  const { api } = useServices();
  const [filter, setFilter] = useState<QueueFilter>(null);
  const query = useQuery({
    queryKey: QUERY_KEYS.moderation.queue,
    queryFn: () => fetchQueue(api),
    staleTime: 0,
  });
  return {
    filter,
    setFilter,
    data: query.data,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: () => void query.refetch(),
  };
}
