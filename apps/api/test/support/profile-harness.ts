import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { UserRole } from '@can-nguoi/shared';
import { configureApp } from '../../src/app.setup';
import { Clock } from '../../src/common/clock/clock';
import { JwtTokenSigner } from '../../src/modules/auth/adapters/jwt-token-signer';
import { AccessTokenGuard } from '../../src/modules/auth/guards/access-token.guard';
import { TokenSigner } from '../../src/modules/auth/ports/token-signer';
import { FakeClock } from '../../src/modules/auth/testing/fake-clock';
import { InMemoryUserRepository } from '../../src/modules/auth/testing/in-memory-user.repository';
import { TestConfigModule } from '../../src/modules/auth/testing/test-config.module';
import { UserRepository } from '../../src/modules/auth/user.repository';
import { AreaRepository } from '../../src/modules/catalog/area.repository';
import { CategoryRepository } from '../../src/modules/catalog/category.repository';
import { EmployerActiveJobsService } from '../../src/modules/employer-jobs/employer-active-jobs.service';
import { EmployerJobCommandService } from '../../src/modules/employer-jobs/employer-job-command.service';
import { EMPLOYER_JOB_STORE } from '../../src/modules/employer-jobs/employer-jobs.tokens';
import { ExtensionPlanner } from '../../src/modules/employer-jobs/extension.planner';
import { JobLifecycleWriter } from '../../src/modules/employer-jobs/job-lifecycle.writer';
import { OwnedJobLoader } from '../../src/modules/employer-jobs/owned-job.loader';
import { InMemoryEmployerJobStore } from '../../src/modules/employer-jobs/testing/in-memory-employer-job.store';
import {
  JOB_POSTING_STORE,
  POSTING_CATALOG,
} from '../../src/modules/job-posting/job-posting.tokens';
import { PostingGate } from '../../src/modules/job-posting/posting-gate.service';
import { InMemoryJobPostingStore } from '../../src/modules/job-posting/testing/in-memory-job-posting.store';
import { InMemoryPostingCatalog } from '../../src/modules/job-posting/testing/in-memory-posting-lookups';
import { RoleChangeLog } from '../../src/modules/profile/ports/role-change-log';
import { CatalogChecker } from '../../src/modules/profile/catalog-checker';
import { ProfileController } from '../../src/modules/profile/profile.controller';
import { ProfileService } from '../../src/modules/profile/profile.service';
import { PROFILE_STORE } from '../../src/modules/profile/profile.tokens';
import { RoleChangeLimiter } from '../../src/modules/profile/role-change.limiter';
import { RoleChangeService } from '../../src/modules/profile/role-change.service';
import { InMemoryProfileStore } from '../../src/modules/profile/testing/in-memory-profile.store';
import { InMemoryRoleChangeLog } from '../../src/modules/profile/testing/in-memory-role-change-log';
import { AREA_ID, CATEGORY_ID, NOW } from './posting-harness';

export interface ProfileHarness {
  app: INestApplication;
  jobs: InMemoryEmployerJobStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

const visible = (ids: string[]) => ({ existsVisible: async (id: string) => ids.includes(id) });

export async function createProfileHarness(): Promise<ProfileHarness> {
  const clock = new FakeClock(NOW);
  const users = new InMemoryUserRepository();
  const jobs = new InMemoryEmployerJobStore();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [ProfileController],
    providers: [
      ProfileService,
      RoleChangeService,
      RoleChangeLimiter,
      CatalogChecker,
      EmployerActiveJobsService,
      EmployerJobCommandService,
      OwnedJobLoader,
      JobLifecycleWriter,
      ExtensionPlanner,
      PostingGate,
      AccessTokenGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: PROFILE_STORE, useValue: new InMemoryProfileStore(users) },
      { provide: RoleChangeLog, useValue: new InMemoryRoleChangeLog() },
      { provide: EMPLOYER_JOB_STORE, useValue: jobs },
      { provide: JOB_POSTING_STORE, useValue: new InMemoryJobPostingStore(clock) },
      { provide: POSTING_CATALOG, useValue: new InMemoryPostingCatalog([CATEGORY_ID], [AREA_ID]) },
      { provide: AreaRepository, useValue: visible([AREA_ID]) },
      { provide: CategoryRepository, useValue: visible([CATEGORY_ID]) },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, jobs, users, signer: module.get(TokenSigner) };
}

export async function loginProfile(
  h: ProfileHarness,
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
