import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/constants/storage-keys';

// Điều kiện tìm kiếm nhớ trên thiết bị cho lần mở sau (FSD FN-09), lưu dạng tham số như địa chỉ trang.
export interface SearchStorage {
  load(): Promise<Record<string, string> | null>;
  save(params: Record<string, string>): Promise<void>;
}

export class SecureSearchStorage implements SearchStorage {
  async load(): Promise<Record<string, string> | null> {
    const raw = await SecureStore.getItemAsync(STORAGE_KEYS.searchFilters);
    return raw ? (JSON.parse(raw) as Record<string, string>) : null;
  }

  save(params: Record<string, string>): Promise<void> {
    return SecureStore.setItemAsync(STORAGE_KEYS.searchFilters, JSON.stringify(params));
  }
}
