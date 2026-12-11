import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/constants/storage-keys';

// Bản nháp tin đang soạn lưu trên thiết bị (FN-05 A5, A6). `Draft` do tính năng đăng tin định nghĩa.
export interface DraftStorage<Draft> {
  loadDraft(): Promise<Draft | null>;
  saveDraft(draft: Draft): Promise<void>;
  clearDraft(): Promise<void>;
  loadConsent(): Promise<boolean>;
  saveConsent(isGiven: boolean): Promise<void>;
}

const TRUE_VALUE = 'true';

export class SecureDraftStorage<Draft> implements DraftStorage<Draft> {
  async loadDraft(): Promise<Draft | null> {
    const raw = await SecureStore.getItemAsync(STORAGE_KEYS.postDraft);
    return raw ? (JSON.parse(raw) as Draft) : null;
  }

  saveDraft(draft: Draft): Promise<void> {
    return SecureStore.setItemAsync(STORAGE_KEYS.postDraft, JSON.stringify(draft));
  }

  clearDraft(): Promise<void> {
    return SecureStore.deleteItemAsync(STORAGE_KEYS.postDraft);
  }

  async loadConsent(): Promise<boolean> {
    return (await SecureStore.getItemAsync(STORAGE_KEYS.postConsent)) === TRUE_VALUE;
  }

  saveConsent(isGiven: boolean): Promise<void> {
    return SecureStore.setItemAsync(STORAGE_KEYS.postConsent, String(isGiven));
  }
}
