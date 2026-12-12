import { useQuery } from '@tanstack/react-query';
import type { ModerationDetail } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchDetail } from '../api/moderation-api';

export interface DetailState {
  data: ModerationDetail | undefined;
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

export function useModerationDetail(jobId: string): DetailState {
  const { api } = useServices();
  const query = useQuery({
    queryKey: QUERY_KEYS.moderation.detail(jobId),
    queryFn: () => fetchDetail(api, jobId),
    staleTime: 0,
  });
  return {
    data: query.data,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: () => void query.refetch(),
  };
}
