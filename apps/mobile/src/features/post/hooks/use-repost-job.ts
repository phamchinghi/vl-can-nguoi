import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import { useServices } from '@/providers/services-provider';
import { fetchEmployerJobDetail } from '../api/post-api';
import { detailToRepostValues } from '../lib/detail-to-form-values';
import { usePostDraftStore } from '../state/post-draft-store';

export interface RepostJob {
  repost: (id: string) => Promise<void>;
  isBusy: boolean;
}

// FN-06 Đăng lại: nạp bản sao vào bản nháp rồi đi tiếp luồng FN-05 (tin mới, mã mới).
export function useRepostJob(): RepostJob {
  const { api } = useServices();
  const router = useRouter();
  const reset = usePostDraftStore((state) => state.reset);
  const [isBusy, setIsBusy] = useState(false);
  const repost = useCallback(
    async (id: string) => {
      setIsBusy(true);
      try {
        const detail = await fetchEmployerJobDetail(api, id);
        reset(detailToRepostValues(detail, new Date()));
        router.push(ROUTES.newJobForm as never);
      } finally {
        setIsBusy(false);
      }
    },
    [api, router, reset],
  );
  return { repost, isBusy };
}
