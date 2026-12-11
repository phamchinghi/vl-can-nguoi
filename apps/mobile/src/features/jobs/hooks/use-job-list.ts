import {
  useInfiniteQuery,
  type InfiniteData,
  type UseInfiniteQueryResult,
} from '@tanstack/react-query';
import type { JobListPage } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ApiError } from '@/lib/api/api-error';
import { useServices } from '@/providers/services-provider';
import { fetchJobPage, type JobSearchParams } from '../api/jobs-api';
import type { JobListState } from './job-list-state';

const FIRST_PAGE = 1;
const NETWORK_STATUS = 0;

type JobListQuery = UseInfiniteQueryResult<InfiniteData<JobListPage>, Error>;

function isNetworkError(error: Error | null): boolean {
  return error instanceof ApiError && error.status === NETWORK_STATUS;
}

type JobListStatus = Pick<
  JobListState,
  'isLoading' | 'isRefreshing' | 'isLoadingMore' | 'hasError' | 'isOffline'
>;

function toStatus(query: JobListQuery, hasData: boolean): JobListStatus {
  return {
    isLoading: query.isLoading,
    isRefreshing: query.isRefetching && !query.isFetchingNextPage,
    isLoadingMore: query.isFetchingNextPage,
    hasError: query.isError && !hasData,
    isOffline: hasData && isNetworkError(query.error),
  };
}

function toJobListState(query: JobListQuery): JobListState {
  const pages = query.data?.pages ?? [];
  return {
    ...toStatus(query, pages.length > 0),
    items: pages.flatMap((page) => page.items),
    total: pages[0]?.total ?? 0,
    loadedAt: query.dataUpdatedAt ? new Date(query.dataUpdatedAt) : null,
    loadMore: () => void (query.hasNextPage && !query.isFetchingNextPage && query.fetchNextPage()),
    refresh: () => void query.refetch(),
  };
}

export function useJobList(search: JobSearchParams, isEnabled: boolean): JobListState {
  const { api } = useServices();
  const query = useInfiniteQuery({
    queryKey: QUERY_KEYS.jobs.list(search),
    queryFn: ({ pageParam }) => fetchJobPage(api, pageParam, search),
    enabled: isEnabled,
    initialPageParam: FIRST_PAGE,
    getNextPageParam: (last) => (last.hasMore ? last.page + 1 : undefined),
  });
  return toJobListState(query);
}
