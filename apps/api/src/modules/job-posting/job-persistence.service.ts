import { Inject, Injectable } from '@nestjs/common';
import type { JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { JOB_POSTING_STORE } from './job-posting.tokens';
import type { JobPostingStore, PostingInput } from './job-posting.types';
import { toNewJobData } from './mappers/new-job.mapper';

export interface SavedJob {
  id: string;
  expiresAt: Date | null;
}

@Injectable()
export class JobPersistence {
  constructor(
    @Inject(JOB_POSTING_STORE) private readonly store: JobPostingStore,
    private readonly clock: Clock,
  ) {}

  async save(ownerId: string, input: PostingInput, status: JobStatus): Promise<SavedJob> {
    const data = toNewJobData({ ownerId, input, status, now: this.clock.now() });
    const created = await this.store.create(data);
    return { id: created.id, expiresAt: data.expiresAt };
  }
}
