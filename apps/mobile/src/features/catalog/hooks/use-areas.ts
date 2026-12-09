import { useQuery } from '@tanstack/react-query';
import type { AreaOption } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchAreas } from '../api/catalog-api';

export function useAreas(): { areas: AreaOption[]; isLoading: boolean } {
  const { api } = useServices();
  const query = useQuery({ queryKey: QUERY_KEYS.catalog.areas, queryFn: () => fetchAreas(api) });
  return { areas: query.data ?? [], isLoading: query.isLoading };
}
