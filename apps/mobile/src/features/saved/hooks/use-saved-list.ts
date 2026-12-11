import { useCallback, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { SavedJobItem } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { clearStoppedJobs, fetchSavedJobs } from '../api/saved-api';
import { useViewerId } from './use-viewer-id';

export interface SavedListState {
  items: SavedJobItem[];
  isLoading: boolean;
  hasError: boolean;
  hasStopped: boolean;
  refresh: () => void;
  clearStopped: () => Promise<void>;
}

const NO_ITEMS: SavedJobItem[] = [];

function anyStopped(items: SavedJobItem[]): boolean {
  return items.some((item) => !item.isRecruiting);
}

function useClearStopped(): () => Promise<void> {
  const { api } = useServices();
  const client = useQueryClient();
  return useCallback(async () => {
    await clearStoppedJobs(api);
    await client.invalidateQueries({ queryKey: QUERY_KEYS.saved.all });
  }, [api, client]);
}

export function useSavedList(): SavedListState {
  const { api } = useServices();
  const userId = useViewerId() ?? '';
  const query = useQuery({
    queryKey: QUERY_KEYS.saved.list(userId),
    queryFn: () => fetchSavedJobs(api),
  });
  const items = query.data?.items ?? NO_ITEMS;
  const hasStopped = useMemo(() => anyStopped(items), [items]);
  const refresh = useCallback(() => void query.refetch(), [query]);
  const clearStopped = useClearStopped();
  const { isLoading, isError } = query;
  return { items, isLoading, hasError: isError, hasStopped, refresh, clearStopped };
}
