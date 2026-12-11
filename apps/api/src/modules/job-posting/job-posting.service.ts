import { Injectable } from '@nestjs/common';
import type { CreateJobResponse } from '@can-nguoi/shared';
import type { Viewer } from '../auth/guards/viewer';
import { JobPersistence } from './job-persistence.service';
import type { PostingInput, PostingSetup } from './job-posting.types';
import { PostingGate } from './posting-gate.service';
import { PostingReview } from './posting-review.service';

@Injectable()
export class JobPostingService {
  constructor(
    private readonly gate: PostingGate,
    private readonly review: PostingReview,
    private readonly persistence: JobPersistence,
  ) {}

  getSetup(viewer: Viewer): Promise<PostingSetup> {
    return this.gate.getSetup(viewer.userId);
  }

  async create(viewer: Viewer, input: PostingInput): Promise<CreateJobResponse> {
    await this.gate.assertAllowed(viewer.userId, input);
    const status = await this.review.resolveStatus(input);
    const saved = await this.persistence.save(viewer.userId, input, status);
    return {
      id: saved.id,
      title: input.title,
      status,
      durationDays: input.durationDays,
      expiresAt: saved.expiresAt?.toISOString() ?? null,
    };
  }
}
