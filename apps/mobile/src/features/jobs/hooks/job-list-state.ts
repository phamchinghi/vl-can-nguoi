import type { JobListItem } from '@can-nguoi/shared';

export interface JobListState {
  items: JobListItem[];
  total: number;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  hasError: boolean;
  isOffline: boolean;
  loadedAt: Date | null;
  loadMore: () => void;
  refresh: () => void;
}
