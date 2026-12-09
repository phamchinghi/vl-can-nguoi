import { useQuery } from '@tanstack/react-query';
import type { JobDetailResponse } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ApiError } from '@/lib/api/api-error';
import { useServices } from '@/providers/services-provider';
import { fetchJobDetail } from '../api/jobs-api';

const NOT_FOUND_STATUS = 404;

export interface JobDetailState {
  data: JobDetailResponse | undefined;
  isLoading: boolean;
  isNotFound: boolean;
  hasError: boolean;
  retry: () => void;
}

export function useJobDetail(id: string): JobDetailState {
  const { api } = useServices();
  const query = useQuery({
    queryKey: QUERY_KEYS.jobs.detail(id),
    queryFn: () => fetchJobDetail(api, id),
    retry: false,
  });
  const isNotFound = query.error instanceof ApiError && query.error.status === NOT_FOUND_STATUS;
  return {
    data: query.data,
    isLoading: query.isLoading,
    isNotFound,
    hasError: query.isError && !isNotFound,
    retry: () => void query.refetch(),
  };
}
