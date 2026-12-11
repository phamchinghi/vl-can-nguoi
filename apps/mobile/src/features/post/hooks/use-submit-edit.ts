import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { JobStatus, MESSAGES, type JobActionResult } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/lib/api/error-message';
import { useServices } from '@/providers/services-provider';
import { useNoticeStore } from '@/store/notice-store';
import { updateJob } from '../api/post-api';
import type { PostingInput } from '../lib/posting-input';

export interface SubmitEdit {
  errorText: string | null;
  isBusy: boolean;
  submit: (input: PostingInput) => void;
}

function noticeFor(result: JobActionResult): string {
  const isPending = result.status === JobStatus.PendingReview;
  return isPending ? MESSAGES.myJobs.editedPending : MESSAGES.myJobs.editedDone;
}

function useEditSuccess(): (result: JobActionResult) => Promise<void> {
  const router = useRouter();
  const queryClient = useQueryClient();
  const showNotice = useNoticeStore((state) => state.show);
  return useCallback(
    async (result) => {
      showNotice(noticeFor(result));
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.myJobs.all });
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.jobs.all });
      router.replace(ROUTES.myJobs as never);
    },
    [queryClient, router, showNotice],
  );
}

// A1: sửa xong có từ khóa đáng ngờ thì tin về Chờ duyệt, báo như lúc đăng.
export function useSubmitEdit(id: string): SubmitEdit {
  const { api } = useServices();
  const onSuccess = useEditSuccess();
  const mutation = useMutation({
    mutationFn: (input: PostingInput) => updateJob(api, id, input),
    onSuccess,
  });
  const errorText = mutation.isError ? getErrorMessage(mutation.error) : null;
  return { errorText, isBusy: mutation.isPending, submit: mutation.mutate };
}
