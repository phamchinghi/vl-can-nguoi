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
import { ReportsController } from '../../src/modules/reports/reports.controller';
import { ReportsService } from '../../src/modules/reports/reports.service';
import { REPORT_STORE } from '../../src/modules/reports/reports.tokens';
import { InMemoryReportStore } from '../../src/modules/reports/testing/in-memory-report.store';
import { NOW } from './posting-harness';

export interface ReportsHarness {
  app: INestApplication;
  store: InMemoryReportStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

export async function createReportsHarness(): Promise<ReportsHarness> {
  const clock = new FakeClock(NOW);
  const store = new InMemoryReportStore(() => clock.now());
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [ReportsController],
    providers: [
      ReportsService,
      AccessTokenGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: REPORT_STORE, useValue: store },
      { provide: Clock, useValue: clock },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, store, users, signer: module.get(TokenSigner) };
}

export async function loginReporter(
  h: ReportsHarness,
  phone: string,
): Promise<{ token: string; userId: string }> {
  const account = await h.users.create({
    phone,
    role: UserRole.Seeker,
    displayName: 'Người báo cáo',
    areaId: 'area-1',
    termsAcceptedAt: NOW,
    termsVersion: '1',
  });
  const token = h.signer.signAccess({ userId: account.id, role: UserRole.Seeker });
  return { token, userId: account.id };
}
