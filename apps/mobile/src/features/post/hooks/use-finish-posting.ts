import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import type { CreateJobResponse } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { ROUTES } from '@/constants/routes';
import { useServices } from '@/providers/services-provider';
import { usePostDraftStore } from '../state/post-draft-store';

// Đăng xong: bỏ bản nháp, nhớ ô đồng ý (QT-09), làm mới danh sách rồi sang màn kết quả.
export function useFinishPosting(): (result: CreateJobResponse) => Promise<void> {
  const { draftStorage } = useServices();
  const router = useRouter();
  const queryClient = useQueryClient();
  const setResult = usePostDraftStore((state) => state.setResult);
  return useCallback(
    async (result) => {
      setResult(result);
      await draftStorage.clearDraft();
      await draftStorage.saveConsent(true);
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.jobs.all });
      router.replace(ROUTES.newJobResult as never);
    },
    [draftStorage, router, queryClient, setResult],
  );
}
