import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchResultCount } from '../api/search-api';
import { toSearchParams, type SearchFilters } from '../lib/search-filters';

// Số tin khớp điều kiện đang chọn trong bảng Bộ lọc, hiện trên nút "Xem N tin".
export function useResultCount(filters: SearchFilters): number | null {
  const { api } = useServices();
  const params = toSearchParams(filters);
  const query = useQuery({
    queryKey: QUERY_KEYS.jobs.count(params),
    queryFn: () => fetchResultCount(api, params),
  });
  return query.data ?? null;
}
