import { useMemo } from 'react';
import type { JobListItem } from '@can-nguoi/shared';
import type { JobCardData } from '@/components/job-card';
import { toJobCard } from '../lib/to-job-card';
import { useNow } from './use-now';

type IsSaved = (jobId: string) => boolean;

function toCards(items: JobListItem[], now: Date, isSaved?: IsSaved): JobCardData[] {
  return items.map((item) => {
    const card = toJobCard(item, now);
    return isSaved ? { ...card, isSaved: isSaved(item.id) } : card;
  });
}

// isSaved có thì thẻ hiện trạng thái Lưu (FN-13); không có thì chỉ hiển thị biểu tượng.
export function useJobCards(items: JobListItem[], isSaved?: IsSaved): JobCardData[] {
  const now = useNow();
  return useMemo(() => toCards(items, now, isSaved), [items, now, isSaved]);
}
