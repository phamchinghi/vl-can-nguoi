import { Injectable } from '@nestjs/common';
import { AUTH_LIMITS, minutesToSeconds } from '@can-nguoi/shared';
import { CodeCheck } from './constants/auth.constants';
import { Hasher } from './ports/hasher';
import { OtpCodeStore } from './ports/otp-code-store';

// Chỉ lưu bản băm của OTP, mỗi số một mã còn hiệu lực (mã mới thay mã cũ).
@Injectable()
export class OtpCodeVault {
  constructor(
    private readonly store: OtpCodeStore,
    private readonly hasher: Hasher,
  ) {}

  put(phone: string, code: string): Promise<void> {
    const ttlSeconds = minutesToSeconds(AUTH_LIMITS.otpTtlMinutes);
    return this.store.save(phone, this.hasher.hash(code), ttlSeconds);
  }

  async check(phone: string, code: string): Promise<CodeCheck> {
    const stored = await this.store.find(phone);
    if (stored === null) return CodeCheck.Missing;
    return stored === this.hasher.hash(code) ? CodeCheck.Match : CodeCheck.Mismatch;
  }

  discard(phone: string): Promise<void> {
    return this.store.remove(phone);
  }
}
