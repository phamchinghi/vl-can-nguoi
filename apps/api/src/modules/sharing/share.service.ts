import { Inject, Injectable } from '@nestjs/common';
import { JobEventType, type JobShareResponse } from '@can-nguoi/shared';
import { SHARE_ACTOR_KEY } from './share.constants';
import { SHARE_EVENT_STORE } from './share.tokens';
import type { ShareEventStore } from './share.types';
import { ShareLinkService } from './share-link.service';
import { ShareTargetService } from './share-target.service';

@Injectable()
export class ShareService {
  constructor(
    private readonly target: ShareTargetService,
    private readonly link: ShareLinkService,
    @Inject(SHARE_EVENT_STORE) private readonly events: ShareEventStore,
  ) {}

  async share(jobId: string): Promise<JobShareResponse> {
    const job = await this.target.findShareable(jobId);
    await this.events.record(job.id, SHARE_ACTOR_KEY, JobEventType.Share);
    return this.link.build(job);
  }
}
