import { useEffect, useState } from 'react';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import type { FormDefaults } from '../lib/post-form-values';
import { usePostingSetup, type PostingSetupState } from './use-posting-setup';

export interface PostDefaults {
  defaults: FormDefaults | null;
  setupState: PostingSetupState;
}

// Điền sẵn từ hồ sơ: số đăng ký, khu vực, và ô đồng ý đã nhớ từ lần đăng trước.
export function usePostDefaults(): PostDefaults {
  const { draftStorage } = useServices();
  const areaId = useSessionStore((state) => state.user?.areaId ?? '');
  const setupState = usePostingSetup();
  const [isConsentGiven, setIsConsentGiven] = useState<boolean | null>(null);
  useEffect(() => {
    void draftStorage.loadConsent().then(setIsConsentGiven);
  }, [draftStorage]);
  const phone = setupState.setup?.defaultPhone;
  const isReady = phone !== undefined && isConsentGiven !== null;
  return {
    defaults: isReady ? { phone: phone ?? '', areaId, isConsentGiven } : null,
    setupState,
  };
}
