import { API_BASE_URL } from '@/config/env';
import { HttpApiClient } from '@/lib/api/api-client';
import { SecureSessionStorage } from '@/lib/storage/session-storage';
import type { Services } from './services-provider';

export const defaultServices: Services = {
  api: new HttpApiClient(API_BASE_URL),
  sessionStorage: new SecureSessionStorage(),
};
