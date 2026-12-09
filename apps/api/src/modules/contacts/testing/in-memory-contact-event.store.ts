import type { JobEventType } from '@can-nguoi/shared';
import { Clock } from '../../../common/clock/clock';
import type { ContactEventStore } from '../contact.types';

export interface RecordedEvent {
  jobId: string;
  actorKey: string;
  type: JobEventType;
  createdAt: Date;
}

export class InMemoryContactEventStore implements ContactEventStore {
  readonly events: RecordedEvent[] = [];

  constructor(private readonly clock: Clock) {}

  async hasViewedSince(actorKey: string, jobId: string, since: Date): Promise<boolean> {
    return this.viewsSince(actorKey, since).some((event) => event.jobId === jobId);
  }

  async countViewedJobsSince(actorKey: string, since: Date): Promise<number> {
    return new Set(this.viewsSince(actorKey, since).map((event) => event.jobId)).size;
  }

  async record(jobId: string, actorKey: string, type: JobEventType): Promise<void> {
    this.events.push({ jobId, actorKey, type, createdAt: this.clock.now() });
  }

  private viewsSince(actorKey: string, since: Date): RecordedEvent[] {
    return this.events.filter(
      (event) =>
        event.actorKey === actorKey && event.type === 'contact_view' && event.createdAt >= since,
    );
  }
}
