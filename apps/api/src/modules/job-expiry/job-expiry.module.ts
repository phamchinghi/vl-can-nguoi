import { Module } from '@nestjs/common';
import { JobExpiryQueueClient } from './job-expiry-queue.client';
import { JobExpiryRepository } from './job-expiry.repository';
import { JobExpiryService } from './job-expiry.service';
import { JOB_EXPIRY_STORE, OWNER_NOTIFIER } from './job-expiry.tokens';
import { JobReminderService } from './job-reminder.service';
import { PendingOwnerNotifier } from './pending-owner-notifier';

@Module({
  providers: [
    JobExpiryService,
    JobReminderService,
    JobExpiryQueueClient,
    { provide: JOB_EXPIRY_STORE, useClass: JobExpiryRepository },
    { provide: OWNER_NOTIFIER, useClass: PendingOwnerNotifier },
  ],
})
export class JobExpiryModule {}
