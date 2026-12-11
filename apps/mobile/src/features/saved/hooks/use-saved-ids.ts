import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchSavedIds } from '../api/saved-api';
import { useViewerId } from './use-viewer-id';

const NO_IDS: readonly string[] = [];

export function useSavedIds(): ReadonlySet<string> {
  const { api } = useServices();
  const userId = useViewerId();
  const query = useQuery({
    queryKey: QUERY_KEYS.saved.ids(userId ?? ''),
    queryFn: () => fetchSavedIds(api),
    enabled: userId !== null,
  });
  return useMemo(() => new Set(query.data?.ids ?? NO_IDS), [query.data]);
}
