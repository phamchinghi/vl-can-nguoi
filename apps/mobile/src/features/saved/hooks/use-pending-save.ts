import { useEffect } from 'react';
import { usePendingSaveStore } from '../store/pending-save-store';
import { useSetSaved } from './use-set-saved';
import { useViewerId } from './use-viewer-id';

// Gắn một lần ở gốc app: có tin đang chờ lưu và đã đăng nhập thì lưu ngay (FN-13 AC-01).
export function usePendingSave(): void {
  const userId = useViewerId();
  const jobId = usePendingSaveStore((state) => state.jobId);
  const setSaved = useSetSaved();
  useEffect(() => {
    if (!userId || !jobId) return;
    usePendingSaveStore.getState().clear();
    void setSaved(jobId, true);
  }, [userId, jobId, setSaved]);
}
