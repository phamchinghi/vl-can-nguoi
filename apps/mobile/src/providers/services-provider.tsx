import { createContext, useContext, type ReactNode } from 'react';
import type { ApiClient } from '@/lib/api/api-client';
import type { PostFormValues } from '@/features/post';
import type { DraftStorage } from '@/lib/storage/draft-storage';
import type { SearchStorage } from '@/lib/storage/search-storage';
import type { SessionStorage } from '@/lib/storage/session-storage';

export interface Services {
  api: ApiClient;
  sessionStorage: SessionStorage;
  draftStorage: DraftStorage<PostFormValues>;
  searchStorage: SearchStorage;
}

const ServicesContext = createContext<Services | null>(null);
const MISSING_PROVIDER = 'ServicesProvider chưa được bọc quanh ứng dụng';

export function ServicesProvider({
  services,
  children,
}: {
  services: Services;
  children: ReactNode;
}) {
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}

export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (!services) throw new Error(MISSING_PROVIDER);
  return services;
}
