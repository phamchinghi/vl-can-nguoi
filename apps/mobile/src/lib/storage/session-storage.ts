import * as SecureStore from 'expo-secure-store';
import type { AuthTokens, SessionUser } from '@can-nguoi/shared';
import { STORAGE_KEYS } from '@/constants/storage-keys';

export interface StoredSession {
  tokens: AuthTokens;
  user: SessionUser;
}

export interface SessionStorage {
  load(): Promise<StoredSession | null>;
  save(session: StoredSession): Promise<void>;
  clear(): Promise<void>;
}

export class SecureSessionStorage implements SessionStorage {
  async load(): Promise<StoredSession | null> {
    const raw = await SecureStore.getItemAsync(STORAGE_KEYS.session);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  }

  save(session: StoredSession): Promise<void> {
    return SecureStore.setItemAsync(STORAGE_KEYS.session, JSON.stringify(session));
  }

  clear(): Promise<void> {
    return SecureStore.deleteItemAsync(STORAGE_KEYS.session);
  }
}
