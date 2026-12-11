import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useServices } from '@/providers/services-provider';
import type { SearchStorage } from '@/lib/storage/search-storage';
import { fromSearchParams, hasAnyFilter, toSearchParams, toUrlParams } from '../lib/search-filters';
import { useSearchStore } from '../store/search-store';

type UrlParams = Record<string, string | undefined>;

async function restoreFromStorage(storage: SearchStorage): Promise<void> {
  const saved = await storage.load();
  useSearchStore.getState().markRestored(fromSearchParams(saved ?? {}));
}

// Khôi phục điều kiện lúc mở (ưu tiên địa chỉ trang, rồi tới bộ nhớ thiết bị), sau đó giữ hai nơi đó khớp với điều kiện hiện tại.
export function useSearchSync(): void {
  const { searchStorage } = useServices();
  const router = useRouter();
  const urlParams = useLocalSearchParams<UrlParams>();
  const { filters, isRestored } = useSearchStore();

  useEffect(() => {
    if (isRestored) return;
    const fromUrl = fromSearchParams(urlParams);
    if (hasAnyFilter(fromUrl)) useSearchStore.getState().markRestored(fromUrl);
    else void restoreFromStorage(searchStorage);
  }, [isRestored, urlParams, searchStorage]);

  useEffect(() => {
    if (!isRestored) return;
    router.setParams(toUrlParams(filters));
    void searchStorage.save(toSearchParams(filters));
  }, [filters, isRestored, router, searchStorage]);
}
