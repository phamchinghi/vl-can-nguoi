import type { ReactElement } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import type { ApiClient } from '@/lib/api/api-client';
import type { PostFormValues } from '@/features/post';
import type { DraftStorage } from '@/lib/storage/draft-storage';
import type { SearchStorage } from '@/lib/storage/search-storage';
import type { SessionStorage } from '@/lib/storage/session-storage';
import { ServicesProvider } from '@/providers/services-provider';

export function createFakeApi(responses: Record<string, unknown> = {}): ApiClient {
  return {
    get: jest.fn(async (path: string) => responses[path]),
    post: jest.fn(async (path: string) => responses[path]),
    put: jest.fn(async (path: string) => responses[path]),
    delete: jest.fn(async (path: string) => responses[path]),
  } as unknown as ApiClient;
}

export function createFakeStorage(): SessionStorage {
  return { load: jest.fn(), save: jest.fn(), clear: jest.fn() };
}

export function createFakeDraftStorage(): DraftStorage<PostFormValues> {
  return {
    loadDraft: jest.fn(async () => null),
    saveDraft: jest.fn(async () => undefined),
    clearDraft: jest.fn(async () => undefined),
    loadConsent: jest.fn(async () => false),
    saveConsent: jest.fn(async () => undefined),
  };
}

export function createFakeSearchStorage(): SearchStorage {
  return { load: jest.fn(async () => null), save: jest.fn(async () => undefined) };
}

export interface StorageOverrides {
  searchStorage?: SearchStorage;
  sessionStorage?: SessionStorage;
  draftStorage?: DraftStorage<PostFormValues>;
}

export async function renderWithProviders(
  ui: ReactElement,
  api: ApiClient = createFakeApi(),
  storages: StorageOverrides = {},
) {
  const services = {
    api,
    sessionStorage: storages.sessionStorage ?? createFakeStorage(),
    draftStorage: storages.draftStorage ?? createFakeDraftStorage(),
    searchStorage: storages.searchStorage ?? createFakeSearchStorage(),
  };
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return await render(
    <ServicesProvider services={services}>
      <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
    </ServicesProvider>,
  );
}
