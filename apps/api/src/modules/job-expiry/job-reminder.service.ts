import { Inject, Injectable } from '@nestjs/common';
import { JOB_EXPIRY_LIMITS, OwnerReminderKind } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { askIfFilledCutoff, expiringWindow } from './expiry-rules';
import { JOB_EXPIRY_STORE, OWNER_NOTIFIER } from './job-expiry.tokens';
import type { JobExpiryStore, OwnerNotifier, ReminderTarget } from './job-expiry.types';

const { reminderBatchSize } = JOB_EXPIRY_LIMITS;

// FN-21: nhắc người tuyển; mỗi loại nhắc chỉ gửi một lần cho mỗi tin.
@Injectable()
export class JobReminderService {
  constructor(
    @Inject(JOB_EXPIRY_STORE) private readonly store: JobExpiryStore,
    @Inject(OWNER_NOTIFIER) private readonly notifier: OwnerNotifier,
    private readonly clock: Clock,
  ) {}

  async remindAll(): Promise<void> {
    await this.remindExpiringSoon();
    await this.remindAskIfFilled();
  }

  private async remindExpiringSoon(): Promise<void> {
    const now = this.clock.now();
    const targets = await this.store.findExpiringSoon(expiringWindow(now), reminderBatchSize);
    for (const target of targets) {
      const isSent = await this.send(target, OwnerReminderKind.ExpiringSoon);
      if (isSent) await this.store.markExpiringReminded(target.id, now);
    }
  }

  private async remindAskIfFilled(): Promise<void> {
    const now = this.clock.now();
    const cutoff = askIfFilledCutoff(now);
    const targets = await this.store.findAskCandidates(cutoff, now, reminderBatchSize);
    for (const target of targets) {
      const isSent = await this.send(target, OwnerReminderKind.AskIfFilled);
      if (isSent) await this.store.markAsked(target.id, now);
    }
  }

  private send(target: ReminderTarget, kind: OwnerReminderKind): Promise<boolean> {
    return this.notifier.send({ ...target, kind });
  }
}
