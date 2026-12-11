import { useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MESSAGES, type JobActionResult } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { getErrorMessage } from '@/lib/api/error-message';
import { useServices } from '@/providers/services-provider';
import { useNoticeStore } from '@/store/notice-store';
import { deleteJob, extendJob, fillJob } from '../api/my-jobs-api';

export interface ExtendRequest {
  id: string;
  days: number;
}

export interface JobMutations {
  fill: (id: string) => Promise<void>;
  extend: (request: ExtendRequest) => Promise<void>;
  remove: (id: string) => Promise<void>;
  isBusy: boolean;
}

type JobCall = () => Promise<JobActionResult>;

function useRefreshLists(): () => Promise<void> {
  const queryClient = useQueryClient();
  return useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.myJobs.all });
    await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.jobs.all });
  }, [queryClient]);
}

interface JobRunner {
  run: (call: JobCall, doneText: string) => Promise<void>;
  isBusy: boolean;
}

function useJobRunner(): JobRunner {
  const refresh = useRefreshLists();
  const show = useNoticeStore((state) => state.show);
  const mutation = useMutation<JobActionResult, Error, JobCall>({ mutationFn: (call) => call() });
  const run = useCallback(
    async (call: JobCall, doneText: string) => {
      try {
        await mutation.mutateAsync(call);
        show(doneText);
        await refresh();
      } catch (error) {
        show(getErrorMessage(error));
      }
    },
    [mutation, show, refresh],
  );
  return { run, isBusy: mutation.isPending };
}

// Mỗi thao tác xong thì báo bằng một thông báo và làm mới cả danh sách riêng lẫn công khai (AC-01).
export function useJobMutations(): JobMutations {
  const { api } = useServices();
  const { run, isBusy } = useJobRunner();
  return {
    fill: (id) => run(() => fillJob(api, id), MESSAGES.myJobs.filledDone),
    extend: ({ id, days }) => run(() => extendJob(api, id, { days }), MESSAGES.myJobs.extendedDone),
    remove: (id) => run(() => deleteJob(api, id), MESSAGES.myJobs.deletedDone),
    isBusy,
  };
}
