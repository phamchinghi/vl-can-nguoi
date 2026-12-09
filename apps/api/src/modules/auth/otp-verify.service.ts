import { Injectable } from '@nestjs/common';
import { AUTH_LIMITS, ErrorCode, minutesToSeconds } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { CodeCheck } from './constants/auth.constants';
import { OtpCodeVault } from './otp-code-vault';
import { assertOtpNotLocked, otpLockedError } from './otp-lock';
import { OtpThrottleStore } from './ports/otp-throttle-store';

@Injectable()
export class OtpVerifyService {
  constructor(
    private readonly vault: OtpCodeVault,
    private readonly throttle: OtpThrottleStore,
  ) {}

  async verify(phone: string, code: string): Promise<void> {
    await assertOtpNotLocked(this.throttle, phone);
    const check = await this.vault.check(phone, code);
    if (check === CodeCheck.Missing) throw new AppError(ErrorCode.OtpExpired);
    if (check === CodeCheck.Mismatch) await this.rejectWrongCode(phone);
    await this.vault.discard(phone);
    await this.throttle.resetAttempts(phone);
  }

  private async rejectWrongCode(phone: string): Promise<never> {
    const lockSeconds = minutesToSeconds(AUTH_LIMITS.otpLockMinutes);
    const attempts = await this.throttle.recordWrongAttempt(phone, lockSeconds);
    if (attempts >= AUTH_LIMITS.otpMaxWrongAttempts) {
      await this.lockOut(phone, lockSeconds);
      throw otpLockedError();
    }
    const attemptsLeft = AUTH_LIMITS.otpMaxWrongAttempts - attempts;
    throw new AppError(ErrorCode.OtpWrong, { params: { attemptsLeft } });
  }

  // Khóa kèm hủy mã đang có để không thể dùng mã đúng trong lúc bị khóa.
  private async lockOut(phone: string, lockSeconds: number): Promise<void> {
    await this.throttle.lock(phone, lockSeconds);
    await this.vault.discard(phone);
    await this.throttle.resetAttempts(phone);
  }
}
