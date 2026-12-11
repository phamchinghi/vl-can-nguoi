import { Module } from '@nestjs/common';
import { JobsModule } from '../jobs/jobs.module';
import { ShareController } from './share.controller';
import { SHARE_EVENT_STORE } from './share.tokens';
import { ShareEventRepository } from './share-event.repository';
import { ShareLinkService } from './share-link.service';
import { ShareService } from './share.service';
import { ShareTargetService } from './share-target.service';

@Module({
  imports: [JobsModule],
  controllers: [ShareController],
  providers: [
    ShareService,
    ShareTargetService,
    ShareLinkService,
    { provide: SHARE_EVENT_STORE, useClass: ShareEventRepository },
  ],
})
export class SharingModule {}
