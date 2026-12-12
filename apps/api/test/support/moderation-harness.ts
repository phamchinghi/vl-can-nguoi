import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { JobStatus, UserRole } from '@can-nguoi/shared';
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
import { DecisionApplier } from '../../src/modules/moderation/decision-applier';
import { ModerationController } from '../../src/modules/moderation/moderation.controller';
import { ModerationDecisionService } from '../../src/modules/moderation/moderation-decision.service';
import { ModerationQueueService } from '../../src/modules/moderation/moderation-queue.service';
import {
  MODERATION_NOTIFIER,
  MODERATION_READER,
  MODERATION_WRITER,
} from '../../src/modules/moderation/moderation.tokens';
import type { OpenJob } from '../../src/modules/moderation/moderation.types';
import { InMemoryModerationStore } from '../../src/modules/moderation/testing/in-memory-moderation.store';
import { RecordingModerationNotifier } from '../../src/modules/moderation/testing/recording-moderation-notifier';
import { NOW } from './posting-harness';

export interface ModerationHarness {
  app: INestApplication;
  store: InMemoryModerationStore;
  notifier: RecordingModerationNotifier;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

export async function createModerationHarness(): Promise<ModerationHarness> {
  const clock = new FakeClock(NOW);
  const store = new InMemoryModerationStore();
  const notifier = new RecordingModerationNotifier();
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [ModerationController],
    providers: [
      ModerationQueueService,
      ModerationDecisionService,
      DecisionApplier,
      AccessTokenGuard,
      RolesGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: MODERATION_READER, useValue: store },
      { provide: MODERATION_WRITER, useValue: store },
      { provide: MODERATION_NOTIFIER, useValue: notifier },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, store, notifier, users, signer: module.get(TokenSigner) };
}

export async function loginAs(h: ModerationHarness, role: UserRole): Promise<string> {
  const account = await h.users.create({
    phone: `09${role.length}${Math.floor(Math.random() * 1_000_000)}`.padEnd(10, '0'),
    role,
    displayName: 'Tài khoản thử',
    areaId: 'area-1',
    termsAcceptedAt: NOW,
    termsVersion: '1',
  });
  return h.signer.signAccess({ userId: account.id, role });
}

const HOUR_MS = 3_600_000;

export function openJob(overrides: Partial<OpenJob> & { waitingHours?: number }): OpenJob {
  const { waitingHours = 1, ...rest } = overrides;
  const since = new Date(NOW.getTime() - waitingHours * HOUR_MS);
  return {
    jobId: 'job-1',
    title: 'Phụ quán',
    description: null,
    payNote: null,
    status: JobStatus.PendingReview,
    isUrgent: false,
    createdAt: since,
    expiresAt: null,
    ownerId: 'owner-1',
    ownerName: 'Chủ quán',
    ownerPhone: '0900000001',
    ownerViolations: 0,
    reports: [],
    ...rest,
  };
}
