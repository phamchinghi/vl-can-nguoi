import type { JobEventType } from '@can-nguoi/shared';
import type { ShareEventStore } from '../share.types';

export interface RecordedShare {
  jobId: string;
  actorKey: string;
  type: JobEventType;
}

export class InMemoryShareEventStore implements ShareEventStore {
  readonly events: RecordedShare[] = [];

  async record(jobId: string, actorKey: string, type: JobEventType): Promise<void> {
    this.events.push({ jobId, actorKey, type });
  }
}
