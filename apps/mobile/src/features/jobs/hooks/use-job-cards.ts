import { useMemo } from 'react';
import type { JobListItem } from '@can-nguoi/shared';
import type { JobCardData } from '@/components/job-card';
import { toJobCard } from '../lib/to-job-card';
import { useNow } from './use-now';

function toCards(items: JobListItem[], now: Date): JobCardData[] {
  return items.map((item) => toJobCard(item, now));
}

export function useJobCards(items: JobListItem[]): JobCardData[] {
  const now = useNow();
  return useMemo(() => toCards(items, now), [items, now]);
}
