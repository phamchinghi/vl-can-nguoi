import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { JobStatus, TIME } from '@can-nguoi/shared';
import { configureApp } from '../../src/app.setup';
import { Clock } from '../../src/common/clock/clock';
import { JwtTokenSigner } from '../../src/modules/auth/adapters/jwt-token-signer';
import { AccessTokenGuard } from '../../src/modules/auth/guards/access-token.guard';
import { TokenSigner } from '../../src/modules/auth/ports/token-signer';
import { FakeClock } from '../../src/modules/auth/testing/fake-clock';
import { InMemoryUserRepository } from '../../src/modules/auth/testing/in-memory-user.repository';
import { TestConfigModule } from '../../src/modules/auth/testing/test-config.module';
import { UserRepository } from '../../src/modules/auth/user.repository';
import { ContactController } from '../../src/modules/contacts/contact.controller';
import { ContactService } from '../../src/modules/contacts/contact.service';
import { ContactTargetService } from '../../src/modules/contacts/contact-target.service';
import { ContactThrottle } from '../../src/modules/contacts/contact-throttle.service';
import {
  CONTACT_EVENT_STORE,
  CONTACT_RATE_STORE,
  CONTACT_SOURCE,
} from '../../src/modules/contacts/contact.tokens';
import type { ContactTarget } from '../../src/modules/contacts/contact.types';
import { InMemoryContactEventStore } from '../../src/modules/contacts/testing/in-memory-contact-event.store';
import { InMemoryContactRateStore } from '../../src/modules/contacts/testing/in-memory-contact-rate.store';
import { InMemoryContactSource } from '../../src/modules/contacts/testing/in-memory-contact.source';

export const NOW = new Date('2026-12-09T03:00:00.000Z');
export const OWNER_ID = 'owner-1';
export const PHONE = '0900000001';
export const ZALO = '0900000002';
export const FACEBOOK = 'https://facebook.com/dam.tom';
export const LOCK_REASON = 'Đăng tin lừa đảo';
export const SPACING_MILLIS = (TIME.secondsPerMinute + 1) * TIME.millisPerSecond;
export const MS_PER_MINUTE = TIME.secondsPerMinute * TIME.millisPerSecond;

export interface Harness {
  app: INestApplication;
  clock: FakeClock;
  source: InMemoryContactSource;
  events: InMemoryContactEventStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

export async function createHarness(): Promise<Harness> {
  const clock = new FakeClock(NOW);
  const source = new InMemoryContactSource();
  const events = new InMemoryContactEventStore(clock);
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [ContactController],
    providers: [
      ContactService,
      ContactTargetService,
      ContactThrottle,
      AccessTokenGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: CONTACT_SOURCE, useValue: source },
      { provide: CONTACT_EVENT_STORE, useValue: events },
      { provide: CONTACT_RATE_STORE, useValue: new InMemoryContactRateStore(clock) },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, clock, source, events, users, signer: module.get(TokenSigner) };
}

export function buildTarget(overrides: Partial<ContactTarget> = {}): ContactTarget {
  return {
    jobId: `job-${Math.random()}`,
    ownerId: OWNER_ID,
    status: JobStatus.Active,
    expiresAt: null,
    phone: PHONE,
    zaloPhone: ZALO,
    facebookUrl: FACEBOOK,
    ...overrides,
  };
}
