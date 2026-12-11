import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { EmployerJobList } from '@can-nguoi/shared';
import { DEFAULT_MY_JOB_TAB, type MyJobTab } from '@/constants/my-jobs';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { fetchMyJobs } from '../api/my-jobs-api';

export interface MyJobsState {
  tab: MyJobTab;
  setTab: (tab: MyJobTab) => void;
  data: EmployerJobList | undefined;
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

// Danh sách luôn hỏi lại máy chủ khi mở lại để thấy thay đổi mới nhất.
export function useMyJobs(): MyJobsState {
  const { api } = useServices();
  const userId = useSessionStore((state) => state.user?.id ?? '');
  const [tab, setTab] = useState<MyJobTab>(DEFAULT_MY_JOB_TAB);
  const query = useQuery({
    queryKey: QUERY_KEYS.myJobs.list(userId, tab),
    queryFn: () => fetchMyJobs(api, tab),
    enabled: Boolean(userId),
    staleTime: 0,
  });
  return {
    tab,
    setTab,
    data: query.data,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: () => void query.refetch(),
  };
}
