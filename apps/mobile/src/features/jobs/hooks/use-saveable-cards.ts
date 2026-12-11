import type { JobListItem } from '@can-nguoi/shared';
import type { JobCardData } from '@/components/job-card';
import { useSaveToggle } from '@/features/saved';
import { useJobCards } from './use-job-cards';

export interface SaveableCards {
  cards: JobCardData[];
  toggleSave: (jobId: string) => void;
}

// FN-13: thẻ tin kèm trạng thái Lưu và hành động bấm Lưu.
export function useSaveableCards(items: JobListItem[]): SaveableCards {
  const saved = useSaveToggle();
  return { cards: useJobCards(items, saved.isSaved), toggleSave: saved.toggle };
}
