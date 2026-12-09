import { Injectable } from '@nestjs/common';
import { AUTH_LIMITS, ErrorCode, hoursToSeconds, type OtpRequestResult } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { OtpDelivery } from './otp-delivery';
import { assertOtpNotLocked } from './otp-lock';
import { OtpThrottleStore } from './ports/otp-throttle-store';

@Injectable()
export class OtpRequestService {
  constructor(
    private readonly throttle: OtpThrottleStore,
    private readonly delivery: OtpDelivery,
  ) {}

  // Kết quả không phụ thuộc số đã có tài khoản hay chưa (không lộ trước khi xác thực OTP).
  async request(phone: string): Promise<OtpRequestResult> {
    await this.assertAllowed(phone);
    await this.sendWithCooldown(phone);
    await this.throttle.recordDailySend(phone, hoursToSeconds(AUTH_LIMITS.otpSendsWindowHours));
    return { resendAfterSeconds: AUTH_LIMITS.otpResendSeconds };
  }

  private async assertAllowed(phone: string): Promise<void> {
    await assertOtpNotLocked(this.throttle, phone);
    const sends = await this.throttle.countDailySends(phone);
    if (sends >= AUTH_LIMITS.otpSendsPerDay) throw new AppError(ErrorCode.OtpDailyLimitReached);
  }

  private async sendWithCooldown(phone: string): Promise<void> {
    const seconds = AUTH_LIMITS.otpResendSeconds;
    if (!(await this.throttle.acquireCooldown(phone, seconds))) {
      throw new AppError(ErrorCode.OtpResendTooSoon, { params: { seconds } });
    }
    await this.deliverOrRelease(phone);
  }

  // A9: gửi lỗi thì không tính vào giới hạn và không bắt người dùng chờ.
  private async deliverOrRelease(phone: string): Promise<void> {
    try {
      await this.delivery.deliver(phone);
    } catch {
      await this.throttle.releaseCooldown(phone);
      throw new AppError(ErrorCode.OtpSendFailed);
    }
  }
}
