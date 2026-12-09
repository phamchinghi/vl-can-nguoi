import type { ReactElement } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import type { ApiClient } from '@/lib/api/api-client';
import type { SessionStorage } from '@/lib/storage/session-storage';
import { ServicesProvider } from '@/providers/services-provider';

export function createFakeApi(responses: Record<string, unknown> = {}): ApiClient {
  return {
    get: jest.fn(async (path: string) => responses[path]),
    post: jest.fn(async (path: string) => responses[path]),
  } as unknown as ApiClient;
}

export function createFakeStorage(): SessionStorage {
  return { load: jest.fn(), save: jest.fn(), clear: jest.fn() };
}

export async function renderWithProviders(
  ui: ReactElement,
  api: ApiClient = createFakeApi(),
  sessionStorage: SessionStorage = createFakeStorage(),
) {
  const services = { api, sessionStorage };
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return await render(
    <ServicesProvider services={services}>
      <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
    </ServicesProvider>,
  );
}
