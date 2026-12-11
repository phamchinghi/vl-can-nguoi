import { useQuery } from '@tanstack/react-query';
import type { PostingSetup } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { fetchPostingSetup } from '../api/post-api';

export interface PostingSetupState {
  setup: PostingSetup | undefined;
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

// A2: hạn mức 10 tin phải biết ngay từ bước chọn mẫu; luôn hỏi lại máy chủ.
export function usePostingSetup(): PostingSetupState {
  const { api } = useServices();
  const userId = useSessionStore((state) => state.user?.id ?? '');
  const query = useQuery({
    queryKey: QUERY_KEYS.post.setup(userId),
    queryFn: () => fetchPostingSetup(api),
    enabled: Boolean(userId),
    gcTime: 0,
  });
  return {
    setup: query.data,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: () => void query.refetch(),
  };
}
