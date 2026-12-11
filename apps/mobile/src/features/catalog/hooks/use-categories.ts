import { useQuery } from '@tanstack/react-query';
import type { CategoryOption } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchCategories } from '../api/catalog-api';

export function useCategories(): { categories: CategoryOption[]; isLoading: boolean } {
  const { api } = useServices();
  const query = useQuery({
    queryKey: QUERY_KEYS.catalog.categories,
    queryFn: () => fetchCategories(api),
  });
  return { categories: query.data ?? [], isLoading: query.isLoading };
}
