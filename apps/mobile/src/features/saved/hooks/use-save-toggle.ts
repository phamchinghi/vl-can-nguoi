import { useCallback } from 'react';
import { usePathname } from 'expo-router';
import { useLoginRedirect } from '@/features/auth';
import { usePendingSaveStore } from '../store/pending-save-store';
import { useSavedIds } from './use-saved-ids';
import { useSetSaved } from './use-set-saved';
import { useViewerId } from './use-viewer-id';

export interface SaveToggle {
  isSaved: (jobId: string) => boolean;
  toggle: (jobId: string) => void;
}

// FN-13: khách bấm Lưu thì đi đăng nhập (A1), đăng nhập xong tự lưu và quay lại.
export function useSaveToggle(): SaveToggle {
  const savedIds = useSavedIds();
  const setSaved = useSetSaved();
  const userId = useViewerId();
  const login = useLoginRedirect();
  const pathname = usePathname();
  const remember = usePendingSaveStore((state) => state.set);
  const isSaved = useCallback((jobId: string) => savedIds.has(jobId), [savedIds]);
  const toggle = useCallback(
    (jobId: string) => {
      if (userId) return void setSaved(jobId, !savedIds.has(jobId));
      remember(jobId);
      login(pathname);
    },
    [userId, setSaved, savedIds, remember, login, pathname],
  );
  return { isSaved, toggle };
}
