import { Inject, Injectable } from '@nestjs/common';
import { UserRole, type ContactChannel, type JobContact } from '@can-nguoi/shared';
import type { Viewer } from '../auth/guards/viewer';
import { CLICK_EVENT_BY_CHANNEL } from './contact.constants';
import { ContactTargetService } from './contact-target.service';
import { ContactThrottle } from './contact-throttle.service';
import { CONTACT_EVENT_STORE } from './contact.tokens';
import type { ContactEventStore, ContactTarget } from './contact.types';
import { toJobContact } from './mappers/contact.mapper';

// FN-11: người đăng tin và quản trị viên xem liên hệ không bị tính vào giới hạn.
function isExempt(viewer: Viewer, target: ContactTarget): boolean {
  return viewer.role === UserRole.Admin || viewer.userId === target.ownerId;
}

@Injectable()
export class ContactService {
  constructor(
    private readonly targets: ContactTargetService,
    private readonly throttle: ContactThrottle,
    @Inject(CONTACT_EVENT_STORE) private readonly events: ContactEventStore,
  ) {}

  async getContact(viewer: Viewer, jobId: string): Promise<JobContact> {
    const target = await this.targets.loadRecruiting(jobId);
    await this.throttle.assertRate(viewer.userId);
    if (!isExempt(viewer, target)) await this.throttle.registerView(viewer.userId, jobId);
    return toJobContact(target);
  }

  async recordClick(viewer: Viewer, jobId: string, channel: ContactChannel): Promise<void> {
    await this.targets.loadRecruiting(jobId);
    await this.events.record(jobId, viewer.userId, CLICK_EVENT_BY_CHANNEL[channel]);
  }
}
