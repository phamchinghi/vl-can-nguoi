import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CatalogModule } from '../catalog/catalog.module';
import { JobPersistence } from './job-persistence.service';
import { JobPostingController } from './job-posting.controller';
import { JobPostingRepository } from './job-posting.repository';
import { JobPostingService } from './job-posting.service';
import {
  JOB_POSTING_STORE,
  POSTING_CATALOG,
  SUSPICIOUS_KEYWORD_SOURCE,
} from './job-posting.tokens';
import { PostingGate } from './posting-gate.service';
import { PostingReview } from './posting-review.service';
import { CatalogPostingLookup } from './prisma-posting-catalog';
import { SuspiciousKeywordRepository } from './suspicious-keyword.repository';

@Module({
  imports: [AuthModule, CatalogModule],
  controllers: [JobPostingController],
  exports: [PostingGate, PostingReview],
  providers: [
    JobPostingService,
    PostingGate,
    PostingReview,
    JobPersistence,
    { provide: JOB_POSTING_STORE, useClass: JobPostingRepository },
    { provide: POSTING_CATALOG, useClass: CatalogPostingLookup },
    { provide: SUSPICIOUS_KEYWORD_SOURCE, useClass: SuspiciousKeywordRepository },
  ],
})
export class JobPostingModule {}
