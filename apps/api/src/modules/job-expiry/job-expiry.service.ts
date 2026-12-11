import { Inject, Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { assertTransition } from '../jobs/job-state-machine';
import { isQuietHour } from './expiry-rules';
import { JobReminderService } from './job-reminder.service';
import { JOB_EXPIRY_STORE } from './job-expiry.tokens';
import type { JobExpiryStore } from './job-expiry.types';

// FN-21: một lượt quét định kỳ. Hết hạn luôn chạy; nhắc chỉ gửi ngoài giờ yên lặng.
@Injectable()
export class JobExpiryService {
  constructor(
    @Inject(JOB_EXPIRY_STORE) private readonly store: JobExpiryStore,
    private readonly reminders: JobReminderService,
    private readonly clock: Clock,
  ) {}

  async sweep(): Promise<number> {
    const now = this.clock.now();
    assertTransition(JobStatus.Active, JobStatus.Expired);
    const expiredCount = await this.store.expireDue(now);
    if (!isQuietHour(now)) await this.reminders.remindAll();
    return expiredCount;
  }
}
