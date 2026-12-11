import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  AUTH_LIMITS,
  AuthStatus,
  ErrorCode,
  FieldErrorCode,
  MESSAGES,
  TIME,
  UserRole,
} from '@can-nguoi/shared';
import { configureApp } from '../src/app.setup';
import { Clock, ClockModule } from '../src/common/clock/clock';
import { AuthModule } from '../src/modules/auth/auth.module';
import { DEV_OTP_CODE } from '../src/modules/auth/constants/auth.constants';
import { OtpCodeStore } from '../src/modules/auth/ports/otp-code-store';
import { OtpSender } from '../src/modules/auth/ports/otp-sender';
import { OtpThrottleStore } from '../src/modules/auth/ports/otp-throttle-store';
import { RefreshTokenRepository } from '../src/modules/auth/refresh-token.repository';
import { UserRepository } from '../src/modules/auth/user.repository';
import { AreaRepository } from '../src/modules/catalog/area.repository';
import { CategoryRepository } from '../src/modules/catalog/category.repository';
import { TemplateRepository } from '../src/modules/catalog/template.repository';
import { FakeClock } from '../src/modules/auth/testing/fake-clock';
import {
  InMemoryAreaRepository,
  TEST_AREA,
} from '../src/modules/auth/testing/in-memory-area.repository';
import { InMemoryOtpCodeStore } from '../src/modules/auth/testing/in-memory-otp-code-store';
import { InMemoryOtpThrottleStore } from '../src/modules/auth/testing/in-memory-otp-throttle-store';
import { InMemoryRefreshTokenRepository } from '../src/modules/auth/testing/in-memory-refresh-token.repository';
import { InMemoryUserRepository } from '../src/modules/auth/testing/in-memory-user.repository';
import { RecordingOtpSender } from '../src/modules/auth/testing/recording-otp-sender';
import { TestConfigModule } from '../src/modules/auth/testing/test-config.module';

const NEW_PHONE = '0912345678';
const LOCKED_PHONE = '0911111111';
const LOCK_REASON = 'Đăng tin lừa đảo';

interface Harness {
  app: INestApplication;
  clock: FakeClock;
  sender: RecordingOtpSender;
  users: InMemoryUserRepository;
}

async function createHarness(): Promise<Harness> {
  const clock = new FakeClock(new Date('2026-12-08T03:00:00.000Z'));
  const sender = new RecordingOtpSender();
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, ClockModule, AuthModule],
  })
    .overrideProvider(Clock)
    .useValue(clock)
    .overrideProvider(OtpSender)
    .useValue(sender)
    .overrideProvider(OtpCodeStore)
    .useValue(new InMemoryOtpCodeStore(clock))
    .overrideProvider(OtpThrottleStore)
    .useValue(new InMemoryOtpThrottleStore(clock))
    .overrideProvider(UserRepository)
    .useValue(users)
    .overrideProvider(RefreshTokenRepository)
    .useValue(new InMemoryRefreshTokenRepository())
    .overrideProvider(AreaRepository)
    .useValue(new InMemoryAreaRepository())
    .overrideProvider(CategoryRepository)
    .useValue({})
    .overrideProvider(TemplateRepository)
    .useValue({})
    .compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, clock, sender, users };
}

async function requestOtp(h: Harness, phone: string) {
  h.clock.advanceMillis(AUTH_LIMITS.otpResendSeconds * TIME.millisPerSecond);
  return request(h.app.getHttpServer()).post('/api/auth/otp/request').send({ phone });
}

function verifyOtp(h: Harness, phone: string, code = DEV_OTP_CODE) {
  return request(h.app.getHttpServer()).post('/api/auth/otp/verify').send({ phone, code });
}

function register(h: Harness, registrationToken: string, overrides: object = {}) {
  const body = {
    registrationToken,
    role: UserRole.Employer,
    displayName: 'Quán Cà Phê Gió',
    areaId: TEST_AREA.id,
    isAgeConfirmed: true,
    isTermsAccepted: true,
    ...overrides,
  };
  return request(h.app.getHttpServer()).post('/api/auth/register').send(body);
}

async function newPhoneToken(h: Harness, phone = NEW_PHONE): Promise<string> {
  await requestOtp(h, phone);
  return (await verifyOtp(h, phone)).body.registrationToken;
}

describe('FN-01 auth (HTTP)', () => {
  let h: Harness;
  beforeEach(async () => {
    h = await createHarness();
  });
  afterEach(() => h.app.close());

  it('AC-02: +84 912 345 678 được chuẩn hóa và OTP gửi tới 0912345678', async () => {
    await requestOtp(h, '+84 912 345 678').then((res) => expect(res.status).toBe(200));
    expect(h.sender.sentTo).toEqual([NEW_PHONE]);
  });

  it('A1: số sai định dạng không gửi OTP', async () => {
    const res = await requestOtp(h, '12345');
    expect(res.status).toBe(400);
    expect(h.sender.sentTo).toHaveLength(0);
  });

  it('AC-04: số mới phải hoàn tất hồ sơ mới có phiên; chưa đăng ký thì chưa có tài khoản', async () => {
    await requestOtp(h, NEW_PHONE);
    const verified = await verifyOtp(h, NEW_PHONE);
    expect(verified.body.status).toBe(AuthStatus.RegistrationRequired);
    expect(verified.body.tokens).toBeUndefined();
    expect(await h.users.findByPhone(NEW_PHONE)).toBeNull();
    const registered = await register(h, verified.body.registrationToken);
    expect(registered.status).toBe(201);
    expect(registered.body.tokens.accessToken).toBeTruthy();
    expect(registered.body.user.role).toBe(UserRole.Employer);
  });

  it('BR-33/Nghị định 13: phản hồi không chứa số điện thoại', async () => {
    const token = await newPhoneToken(h);
    const registered = await register(h, token);
    expect(JSON.stringify(registered.body)).not.toContain(NEW_PHONE);
  });

  it('người dùng cũ đăng nhập thẳng bằng OTP', async () => {
    await register(h, await newPhoneToken(h));
    await requestOtp(h, NEW_PHONE);
    const res = await verifyOtp(h, NEW_PHONE);
    expect(res.body.status).toBe(AuthStatus.Authenticated);
  });

  it('yêu cầu OTP trả cùng một kết quả dù số đã có tài khoản hay chưa', async () => {
    await register(h, await newPhoneToken(h));
    const existing = await requestOtp(h, NEW_PHONE);
    const fresh = await requestOtp(h, '0987654321');
    expect(existing.body).toEqual(fresh.body);
  });

  it('A6: tài khoản bị khóa không có phiên, báo lý do', async () => {
    h.users.seedLocked(LOCKED_PHONE, LOCK_REASON);
    await requestOtp(h, LOCKED_PHONE);
    const res = await verifyOtp(h, LOCKED_PHONE);
    expect(res.status).toBe(403);
    expect(res.body.code).toBe(ErrorCode.AccountLocked);
    expect(res.body.message).toContain(LOCK_REASON);
  });

  it('A7: thiếu xác nhận 15 tuổi hoặc điều khoản thì bị từ chối', async () => {
    const token = await newPhoneToken(h);
    const res = await register(h, token, { isAgeConfirmed: false, isTermsAccepted: false });
    expect(res.status).toBe(400);
    const codes = res.body.details.map((d: { code: string }) => d.code);
    expect(codes).toEqual(
      expect.arrayContaining([FieldErrorCode.AgeNotConfirmed, FieldErrorCode.TermsNotAccepted]),
    );
  });

  it('không đăng ký được với khu vực không tồn tại hoặc token giả', async () => {
    const token = await newPhoneToken(h);
    expect((await register(h, token, { areaId: 'khong-co' })).status).toBe(400);
    const forged = await register(h, 'token-gia');
    expect(forged.status).toBe(401);
    expect(forged.body.message).toBe(MESSAGES.errors[ErrorCode.Unauthorized]);
  });

  it('refresh cấp token mới và token cũ không dùng lại được', async () => {
    const registered = await register(h, await newPhoneToken(h));
    const { refreshToken } = registered.body.tokens;
    const server = h.app.getHttpServer();
    const first = await request(server).post('/api/auth/refresh').send({ refreshToken });
    expect(first.status).toBe(200);
    expect(first.body.refreshToken).not.toBe(refreshToken);
    const reuse = await request(server).post('/api/auth/refresh').send({ refreshToken });
    expect(reuse.status).toBe(401);
  });
});
