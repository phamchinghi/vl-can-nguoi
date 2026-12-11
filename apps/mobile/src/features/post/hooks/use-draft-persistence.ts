import { useEffect } from 'react';
import { useServices } from '@/providers/services-provider';
import { DRAFT_SAVE_DELAY_MS } from '@/theme/tokens';
import type { DraftStorage } from '@/lib/storage/draft-storage';
import type { PostFormValues } from '../lib/post-form-values';
import { usePostDraftStore } from '../state/post-draft-store';

function scheduleSave(storage: DraftStorage<PostFormValues>, values: PostFormValues): () => void {
  const timer = setTimeout(() => void storage.saveDraft(values), DRAFT_SAVE_DELAY_MS);
  return () => clearTimeout(timer);
}

// A5, A6: mọi thay đổi ở biểu mẫu vào kho chung và được lưu trên thiết bị sau một nhịp ngắn.
export function useDraftPersistence(values: PostFormValues): void {
  const { draftStorage } = useServices();
  const setValues = usePostDraftStore((state) => state.setValues);
  useEffect(() => setValues(values), [values, setValues]);
  useEffect(() => scheduleSave(draftStorage, values), [values, draftStorage]);
}
