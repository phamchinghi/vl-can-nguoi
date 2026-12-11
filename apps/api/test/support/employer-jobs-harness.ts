import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { JobShift, JobStatus, PayType, addDays } from '@can-nguoi/shared';
import { configureApp } from '../../src/app.setup';
import { Clock } from '../../src/common/clock/clock';
import { JwtTokenSigner } from '../../src/modules/auth/adapters/jwt-token-signer';
import { AccessTokenGuard } from '../../src/modules/auth/guards/access-token.guard';
import { RolesGuard } from '../../src/modules/auth/guards/roles.guard';
import { TokenSigner } from '../../src/modules/auth/ports/token-signer';
import { FakeClock } from '../../src/modules/auth/testing/fake-clock';
import { InMemoryUserRepository } from '../../src/modules/auth/testing/in-memory-user.repository';
import { TestConfigModule } from '../../src/modules/auth/testing/test-config.module';
import { UserRepository } from '../../src/modules/auth/user.repository';
import { EmployerJobCommandService } from '../../src/modules/employer-jobs/employer-job-command.service';
import { EmployerJobEditService } from '../../src/modules/employer-jobs/employer-job-edit.service';
import { EmployerJobListService } from '../../src/modules/employer-jobs/employer-job-list.service';
import { EmployerJobsController } from '../../src/modules/employer-jobs/employer-jobs.controller';
import { EMPLOYER_JOB_STORE } from '../../src/modules/employer-jobs/employer-jobs.tokens';
import type { EmployerJobRecord } from '../../src/modules/employer-jobs/employer-jobs.types';
import { InMemoryEmployerJobStore } from '../../src/modules/employer-jobs/testing/in-memory-employer-job.store';
import { ExtensionPlanner } from '../../src/modules/employer-jobs/extension.planner';
import { JobLifecycleWriter } from '../../src/modules/employer-jobs/job-lifecycle.writer';
import { OwnedJobLoader } from '../../src/modules/employer-jobs/owned-job.loader';
import {
  JOB_POSTING_STORE,
  POSTING_CATALOG,
  SUSPICIOUS_KEYWORD_SOURCE,
} from '../../src/modules/job-posting/job-posting.tokens';
import { PostingGate } from '../../src/modules/job-posting/posting-gate.service';
import { PostingReview } from '../../src/modules/job-posting/posting-review.service';
import { InMemoryJobPostingStore } from '../../src/modules/job-posting/testing/in-memory-job-posting.store';
import {
  InMemoryKeywordSource,
  InMemoryPostingCatalog,
} from '../../src/modules/job-posting/testing/in-memory-posting-lookups';
import { AREA_ID, CATEGORY_ID, KEYWORDS, NOW } from './posting-harness';

export interface EmployerJobsHarness {
  app: INestApplication;
  clock: FakeClock;
  jobs: InMemoryEmployerJobStore;
  posting: InMemoryJobPostingStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

export async function createEmployerJobsHarness(): Promise<EmployerJobsHarness> {
  const clock = new FakeClock(NOW);
  const jobs = new InMemoryEmployerJobStore();
  const posting = new InMemoryJobPostingStore(clock);
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [EmployerJobsController],
    providers: [
      EmployerJobListService,
      EmployerJobCommandService,
      EmployerJobEditService,
      OwnedJobLoader,
      JobLifecycleWriter,
      ExtensionPlanner,
      PostingGate,
      PostingReview,
      AccessTokenGuard,
      RolesGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: EMPLOYER_JOB_STORE, useValue: jobs },
      { provide: JOB_POSTING_STORE, useValue: posting },
      { provide: POSTING_CATALOG, useValue: new InMemoryPostingCatalog([CATEGORY_ID], [AREA_ID]) },
      { provide: SUSPICIOUS_KEYWORD_SOURCE, useValue: new InMemoryKeywordSource(KEYWORDS) },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, clock, jobs, posting, users, signer: module.get(TokenSigner) };
}

export interface JobFixture {
  id: string;
  ownerId: string;
  status: JobStatus;
  expiresInDays?: number;
  firstActiveDaysAgo?: number;
  isUrgent?: boolean;
  title?: string;
}

// Dựng sẵn một tin của người tuyển; expiresInDays âm nghĩa là đã hết hạn.
export function buildJob(fixture: JobFixture): EmployerJobRecord {
  const { expiresInDays = 7, firstActiveDaysAgo = 1 } = fixture;
  return {
    id: fixture.id,
    ownerId: fixture.ownerId,
    status: fixture.status,
    expiresAt: addDays(NOW, expiresInDays),
    firstActiveAt: addDays(NOW, -firstActiveDaysAgo),
    content: {
      categoryId: CATEGORY_ID,
      areaId: AREA_ID,
      title: fixture.title ?? 'Cần phụ quán buổi sáng',
      description: null,
      shifts: [JobShift.Morning],
      workHours: null,
      startDate: new Date('2026-12-09'),
      payType: PayType.Daily,
      payFrom: 200_000,
      payTo: null,
      payNote: null,
      slots: 1,
      addressDetail: null,
      isUrgent: fixture.isUrgent ?? false,
      contact: { phone: '0912345678', zaloPhone: null, facebookUrl: null },
    },
  };
}
