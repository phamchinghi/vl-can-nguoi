import { useCallback, useEffect, useState } from 'react';
import { useServices } from '@/providers/services-provider';
import type { DraftStorage } from '@/lib/storage/draft-storage';
import {
  buildDefaultValues,
  type FormDefaults,
  type PostFormValues,
} from '../lib/post-form-values';
import { usePostDraftStore } from '../state/post-draft-store';

export interface DraftResume {
  saved: PostFormValues | null;
  continueDraft: () => PostFormValues | null;
  discardDraft: (defaults: FormDefaults) => Promise<void>;
}

function hasContent(values: PostFormValues | null): values is PostFormValues {
  return Boolean(values && (values.title.trim() || values.payFrom.trim()));
}

async function loadSaved(
  storage: DraftStorage<PostFormValues>,
  onLoaded: (values: PostFormValues | null) => void,
): Promise<void> {
  const draft = await storage.loadDraft();
  onLoaded(hasContent(draft) ? draft : null);
}

// A6: lần mở Đăng tin sau hỏi "Tiếp tục tin đang soạn?".
export function useDraftResume(): DraftResume {
  const { draftStorage } = useServices();
  const [saved, setSaved] = useState<PostFormValues | null>(null);
  const reset = usePostDraftStore((state) => state.reset);
  useEffect(() => void loadSaved(draftStorage, setSaved), [draftStorage]);
  const continueDraft = useCallback(() => {
    if (saved) reset(saved);
    return saved;
  }, [saved, reset]);
  const discardDraft = useCallback(
    async (defaults: FormDefaults) => {
      await draftStorage.clearDraft();
      reset(buildDefaultValues(defaults));
      setSaved(null);
    },
    [draftStorage, reset],
  );
  return { saved, continueDraft, discardDraft };
}
