import { API_PATHS } from '@/constants/api';
import { API_BASE_URL } from '@/config/env';
import { HttpApiClient } from '@/lib/api/api-client';
import { StoredAuthSource } from '@/lib/api/stored-auth-source';
import { SecureDraftStorage } from '@/lib/storage/draft-storage';
import { SecureSearchStorage } from '@/lib/storage/search-storage';
import { SecureSessionStorage } from '@/lib/storage/session-storage';
import type { AuthTokens } from '@can-nguoi/shared';
import type { Services } from './services-provider';

const sessionStorage = new SecureSessionStorage();
const plainClient = new HttpApiClient(API_BASE_URL);

function requestRefresh(refreshToken: string): Promise<AuthTokens> {
  return plainClient.post<AuthTokens>(API_PATHS.refresh, { refreshToken });
}

const authSource = new StoredAuthSource(sessionStorage, requestRefresh);

export const defaultServices: Services = {
  api: new HttpApiClient(API_BASE_URL, fetch, authSource),
  sessionStorage,
  draftStorage: new SecureDraftStorage(),
  searchStorage: new SecureSearchStorage(),
};
