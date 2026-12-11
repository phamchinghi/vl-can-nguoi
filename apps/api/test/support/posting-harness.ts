import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import {
  JOB_DURATION_DAYS,
  JobShift,
  PayType,
  UserRole,
  type CreateJobFormValues,
} from '@can-nguoi/shared';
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
import { JobPersistence } from '../../src/modules/job-posting/job-persistence.service';
import { JobPostingController } from '../../src/modules/job-posting/job-posting.controller';
import { JobPostingService } from '../../src/modules/job-posting/job-posting.service';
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

export const NOW = new Date('2026-12-09T03:00:00.000Z');
export const CATEGORY_ID = 'cat-1';
export const AREA_ID = 'area-1';
export const KEYWORDS = ['đặt cọc', 'phí giữ chỗ'] as const;

export const VALID_JOB: CreateJobFormValues = {
  categoryId: CATEGORY_ID,
  areaId: AREA_ID,
  title: 'Cần phụ quán buổi sáng',
  shifts: [JobShift.Morning],
  startDate: '2026-12-09',
  payType: PayType.Daily,
  payFrom: 200_000,
  slots: 1,
  isUrgent: false,
  durationDays: JOB_DURATION_DAYS.normalDefault,
  isConsentGiven: true,
  phone: '0912345678',
};

export interface PostingHarness {
  app: INestApplication;
  clock: FakeClock;
  store: InMemoryJobPostingStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

export async function createPostingHarness(): Promise<PostingHarness> {
  const clock = new FakeClock(NOW);
  const store = new InMemoryJobPostingStore(clock);
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [JobPostingController],
    providers: [
      JobPostingService,
      PostingGate,
      PostingReview,
      JobPersistence,
      AccessTokenGuard,
      RolesGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: JOB_POSTING_STORE, useValue: store },
      { provide: POSTING_CATALOG, useValue: new InMemoryPostingCatalog([CATEGORY_ID], [AREA_ID]) },
      { provide: SUSPICIOUS_KEYWORD_SOURCE, useValue: new InMemoryKeywordSource(KEYWORDS) },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, clock, store, users, signer: module.get(TokenSigner) };
}

export async function loginAs(
  h: PostingHarness,
  role: UserRole,
  phone = '0911000001',
): Promise<{ token: string; userId: string }> {
  const account = await h.users.create({
    phone,
    role,
    displayName: 'Người dùng thử',
    areaId: AREA_ID,
    termsAcceptedAt: NOW,
    termsVersion: '1',
  });
  return { token: h.signer.signAccess({ userId: account.id, role }), userId: account.id };
}
