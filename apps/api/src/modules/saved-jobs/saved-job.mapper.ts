import type { SavedJobItem } from '@can-nguoi/shared';
import { isListable } from '../jobs/job-list-rules';
import { toJobListItem } from '../jobs/mappers/job-list.mapper';
import type { SavedJobRow } from './saved-jobs.types';

export function toSavedJobItem(row: SavedJobRow, now: Date): SavedJobItem {
  return { ...toJobListItem(row), isRecruiting: isListable(row, now) };
}
