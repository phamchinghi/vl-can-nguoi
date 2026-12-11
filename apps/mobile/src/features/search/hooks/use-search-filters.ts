import { useCallback } from 'react';
import { removeCondition, type Condition } from '../lib/conditions';
import { EMPTY_FILTERS, type SearchFilters } from '../lib/search-filters';
import { useSearchStore } from '../store/search-store';

export interface SearchFiltersApi {
  filters: SearchFilters;
  isRestored: boolean;
  setFilters: (filters: SearchFilters) => void;
  remove: (condition: Condition) => void;
  clearAll: () => void;
}

export function useSearchFilters(): SearchFiltersApi {
  const filters = useSearchStore((state) => state.filters);
  const isRestored = useSearchStore((state) => state.isRestored);
  const setFilters = useSearchStore((state) => state.setFilters);
  const remove = useCallback(
    (condition: Condition) =>
      setFilters(removeCondition(useSearchStore.getState().filters, condition)),
    [setFilters],
  );
  const clearAll = useCallback(
    () => setFilters({ ...EMPTY_FILTERS, q: useSearchStore.getState().filters.q }),
    [setFilters],
  );
  return { filters, isRestored, setFilters, remove, clearAll };
}
