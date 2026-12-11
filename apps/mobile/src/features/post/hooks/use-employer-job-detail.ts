import { useQuery } from '@tanstack/react-query';
import type { EmployerJobDetail } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchEmployerJobDetail } from '../api/post-api';

export interface EmployerJobDetailState {
  detail: EmployerJobDetail | undefined;
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

// Sửa tin luôn lấy bản mới nhất từ máy chủ (không dùng bản đã lưu tạm).
export function useEmployerJobDetail(id: string): EmployerJobDetailState {
  const { api } = useServices();
  const query = useQuery({
    queryKey: QUERY_KEYS.myJobs.detail(id),
    queryFn: () => fetchEmployerJobDetail(api, id),
    gcTime: 0,
  });
  return {
    detail: query.data,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: () => void query.refetch(),
  };
}
