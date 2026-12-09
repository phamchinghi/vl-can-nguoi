import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  CONTACT_LIMITS,
  ErrorCode,
  JobEventType,
  TIME,
  startOfVietnamDay,
} from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { CONTACT_EVENT_STORE, CONTACT_RATE_STORE } from './contact.tokens';
import type { ContactEventStore, ContactRateStore } from './contact.types';

const BLOCK_SECONDS = CONTACT_LIMITS.queryBlockMinutes * TIME.secondsPerMinute;

@Injectable()
export class ContactThrottle {
  private readonly logger = new Logger(ContactThrottle.name);

  constructor(
    @Inject(CONTACT_RATE_STORE) private readonly rates: ContactRateStore,
    @Inject(CONTACT_EVENT_STORE) private readonly events: ContactEventStore,
    private readonly clock: Clock,
  ) {}

  // FN-11 A3: quá 10 lần/phút thì chặn 5 phút và ghi nhận để quản trị viên xem xét.
  async assertRate(userId: string): Promise<void> {
    if (await this.rates.isBlocked(userId)) throw new AppError(ErrorCode.ContactRateLimited);
    const count = await this.rates.countQuery(userId, TIME.secondsPerMinute);
    if (count <= CONTACT_LIMITS.queriesPerMinute) return;
    await this.rates.block(userId, BLOCK_SECONDS);
    this.logger.warn(`contact rate limit exceeded by user ${userId}`);
    throw new AppError(ErrorCode.ContactRateLimited);
  }

  // FN-11 A1: tối đa 30 tin khác nhau mỗi ngày; xem lại tin đã xem không tính thêm.
  async registerView(userId: string, jobId: string): Promise<void> {
    const dayStart = startOfVietnamDay(this.clock.now());
    if (await this.events.hasViewedSince(userId, jobId, dayStart)) return;
    const viewed = await this.events.countViewedJobsSince(userId, dayStart);
    if (viewed >= CONTACT_LIMITS.viewsPerDay)
      throw new AppError(ErrorCode.ContactDailyLimitReached);
    await this.events.record(jobId, userId, JobEventType.ContactView);
  }
}
