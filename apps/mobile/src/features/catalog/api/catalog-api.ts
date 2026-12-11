import type { AreaOption, CategoryOption } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

export function fetchAreas(client: ApiClient): Promise<AreaOption[]> {
  return client.get(API_PATHS.areas);
}

export function fetchCategories(client: ApiClient): Promise<CategoryOption[]> {
  return client.get(API_PATHS.categories);
}
