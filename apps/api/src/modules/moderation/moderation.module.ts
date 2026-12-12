import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { DecisionApplier } from './decision-applier';
import { ModerationController } from './moderation.controller';
import { ModerationDecisionService } from './moderation-decision.service';
import { ModerationQueueService } from './moderation-queue.service';
import { ModerationRepository } from './moderation.repository';
import { MODERATION_NOTIFIER, MODERATION_READER, MODERATION_WRITER } from './moderation.tokens';
import { PendingModerationNotifier } from './pending-moderation-notifier';

@Module({
  imports: [AuthModule],
  controllers: [ModerationController],
  providers: [
    ModerationQueueService,
    ModerationDecisionService,
    DecisionApplier,
    ModerationRepository,
    { provide: MODERATION_READER, useExisting: ModerationRepository },
    { provide: MODERATION_WRITER, useExisting: ModerationRepository },
    { provide: MODERATION_NOTIFIER, useClass: PendingModerationNotifier },
  ],
})
export class ModerationModule {}
