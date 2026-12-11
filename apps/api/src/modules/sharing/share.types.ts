import type { JobEventType } from '@can-nguoi/shared';

export interface ShareEventStore {
  record(jobId: string, actorKey: string, type: JobEventType): Promise<void>;
}
