import { AUTH_LIMITS, ErrorCode, minutesToMillis, TIME } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { FixedOtpCodeGenerator } from './adapters/fixed-otp-code-generator';
import { OtpCodeVault } from './otp-code-vault';
import { OtpDelivery } from './otp-delivery';
import { OtpRequestService } from './otp-request.service';
import { OtpVerifyService } from './otp-verify.service';
import { FakeClock } from './testing/fake-clock';
import { InMemoryOtpCodeStore } from './testing/in-memory-otp-code-store';
import { InMemoryOtpThrottleStore } from './testing/in-memory-otp-throttle-store';
import { RecordingOtpSender } from './testing/recording-otp-sender';

const PHONE = '0912345678';
const GOOD_CODE = '123456';
const BAD_CODE = '000000';
const START = new Date('2026-12-08T03:00:00.000Z');

class IdentityHasher {
  hash(value: string): string {
    return `h:${value}`;
  }
}

function build() {
  const clock = new FakeClock(START);
  const throttle = new InMemoryOtpThrottleStore(clock);
  const sender = new RecordingOtpSender();
  const vault = new OtpCodeVault(new InMemoryOtpCodeStore(clock), new IdentityHasher());
  const delivery = new OtpDelivery(new FixedOtpCodeGenerator(GOOD_CODE), sender, vault);
  const requests = new OtpRequestService(throttle, delivery);
  const verifier = new OtpVerifyService(vault, throttle);
  return { clock, sender, requests, verifier };
}

async function errorCodeOf(run: () => Promise<unknown>): Promise<string | undefined> {
  try {
    await run();
  } catch (error) {
    return (error as AppError).code;
  }
  return undefined;
}

async function wrongAttempts(verifier: OtpVerifyService, times: number): Promise<void> {
  for (let i = 0; i < times; i += 1) await errorCodeOf(() => verifier.verify(PHONE, BAD_CODE));
}

describe('OTP flow', () => {
  it('mã đúng được chấp nhận và chỉ dùng được một lần', async () => {
    const { requests, verifier } = build();
    await requests.request(PHONE);
    await expect(verifier.verify(PHONE, GOOD_CODE)).resolves.toBeUndefined();
    expect(await errorCodeOf(() => verifier.verify(PHONE, GOOD_CODE))).toBe(ErrorCode.OtpExpired);
  });

  it('A2: sai mã báo còn bao nhiêu lần thử', async () => {
    const { requests, verifier } = build();
    await requests.request(PHONE);
    try {
      await verifier.verify(PHONE, BAD_CODE);
    } catch (error) {
      expect((error as AppError).params).toEqual({
        attemptsLeft: AUTH_LIMITS.otpMaxWrongAttempts - 1,
      });
    }
  });

  it('AC-03: sai 5 lần thì bị khóa, kể cả nhập mã đúng, trong 15 phút', async () => {
    const { clock, requests, verifier } = build();
    await requests.request(PHONE);
    await wrongAttempts(verifier, AUTH_LIMITS.otpMaxWrongAttempts);
    expect(await errorCodeOf(() => verifier.verify(PHONE, GOOD_CODE))).toBe(ErrorCode.OtpLocked);
    expect(await errorCodeOf(() => requests.request(PHONE))).toBe(ErrorCode.OtpLocked);
    clock.advanceMillis(minutesToMillis(AUTH_LIMITS.otpLockMinutes) + TIME.millisPerSecond);
    expect(await errorCodeOf(() => verifier.verify(PHONE, GOOD_CODE))).toBe(ErrorCode.OtpExpired);
  });

  it('A3: mã quá 5 phút thì hết hạn', async () => {
    const { clock, requests, verifier } = build();
    await requests.request(PHONE);
    clock.advanceMillis(minutesToMillis(AUTH_LIMITS.otpTtlMinutes) + TIME.millisPerSecond);
    expect(await errorCodeOf(() => verifier.verify(PHONE, GOOD_CODE))).toBe(ErrorCode.OtpExpired);
  });

  it('A4: chưa đủ 60 giây thì không gửi lại', async () => {
    const { clock, sender, requests } = build();
    await requests.request(PHONE);
    expect(await errorCodeOf(() => requests.request(PHONE))).toBe(ErrorCode.OtpResendTooSoon);
    clock.advanceMillis(AUTH_LIMITS.otpResendSeconds * TIME.millisPerSecond);
    await requests.request(PHONE);
    expect(sender.sentTo).toHaveLength(2);
  });

  it('A5: quá 5 lần gửi trong ngày thì từ chối', async () => {
    const { clock, requests } = build();
    for (let i = 0; i < AUTH_LIMITS.otpSendsPerDay; i += 1) {
      await requests.request(PHONE);
      clock.advanceMillis(AUTH_LIMITS.otpResendSeconds * TIME.millisPerSecond);
    }
    expect(await errorCodeOf(() => requests.request(PHONE))).toBe(ErrorCode.OtpDailyLimitReached);
  });

  it('A9: gửi lỗi báo OtpSendFailed, không tính vào giới hạn và cho gửi lại ngay', async () => {
    const { sender, requests } = build();
    sender.shouldFail = true;
    expect(await errorCodeOf(() => requests.request(PHONE))).toBe(ErrorCode.OtpSendFailed);
    sender.shouldFail = false;
    await expect(requests.request(PHONE)).resolves.toEqual({
      resendAfterSeconds: AUTH_LIMITS.otpResendSeconds,
    });
  });
});
