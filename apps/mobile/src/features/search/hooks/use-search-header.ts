import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';
import { useAreas, useCategories } from '@/features/catalog';
import { listConditions, toggleItem, type Condition } from '../lib/conditions';
import type { CatalogNames } from '../lib/condition-label';
import type { SearchFilters } from '../lib/search-filters';
import { useKeywordInput, type KeywordInput } from './use-keyword-input';
import { useSearchFilters } from './use-search-filters';

export interface SearchHeaderState {
  filters: SearchFilters;
  keyword: KeywordInput;
  catalog: CatalogNames;
  conditions: Condition[];
  isSheetVisible: boolean;
  openSheet: () => void;
  closeSheet: () => void;
  toggleCategory: (id: string) => void;
  applyFilters: (filters: SearchFilters) => void;
  remove: (condition: Condition) => void;
  clearAll: () => void;
}

function useCatalogNames(): CatalogNames {
  const { categories } = useCategories();
  const { areas } = useAreas();
  return { categories, areas };
}

function useKeywordCommit(): KeywordInput {
  const { filters, setFilters } = useSearchFilters();
  const commit = useCallback((q: string) => setFilters({ ...filters, q }), [filters, setFilters]);
  return useKeywordInput(filters.q, commit);
}

function useSheetVisibility() {
  const [isSheetVisible, setSheetVisible] = useState(false);
  const openSheet = useCallback(() => {
    Keyboard.dismiss();
    setSheetVisible(true);
  }, []);
  const closeSheet = useCallback(() => setSheetVisible(false), []);
  return { isSheetVisible, openSheet, closeSheet };
}

function useFilterActions() {
  const { filters, setFilters } = useSearchFilters();
  const sheet = useSheetVisibility();
  const toggleCategory = useCallback(
    (id: string) => setFilters({ ...filters, categoryIds: toggleItem(filters.categoryIds, id) }),
    [filters, setFilters],
  );
  const { closeSheet } = sheet;
  const applyFilters = useCallback(
    (next: SearchFilters) => {
      setFilters({ ...next, q: filters.q });
      closeSheet();
    },
    [filters.q, setFilters, closeSheet],
  );
  return { ...sheet, toggleCategory, applyFilters };
}

export function useSearchHeader(): SearchHeaderState {
  const { filters, remove, clearAll } = useSearchFilters();
  const actions = useFilterActions();
  const keyword = useKeywordCommit();
  const catalog = useCatalogNames();
  return {
    filters,
    keyword,
    catalog,
    conditions: listConditions(filters),
    remove,
    clearAll,
    ...actions,
  };
}
