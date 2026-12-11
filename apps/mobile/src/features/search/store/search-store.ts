import { create } from 'zustand';
import { EMPTY_FILTERS, type SearchFilters } from '../lib/search-filters';

interface SearchState {
  filters: SearchFilters;
  isRestored: boolean;
  setFilters: (filters: SearchFilters) => void;
  markRestored: (filters: SearchFilters) => void;
}

// Điều kiện tìm kiếm đang áp dụng ở Trang chủ (FSD FN-09).
export const useSearchStore = create<SearchState>((set) => ({
  filters: EMPTY_FILTERS,
  isRestored: false,
  setFilters: (filters) => set({ filters }),
  markRestored: (filters) => set({ filters, isRestored: true }),
}));

export function resetSearchState(): void {
  useSearchStore.setState({ filters: EMPTY_FILTERS, isRestored: false });
}
