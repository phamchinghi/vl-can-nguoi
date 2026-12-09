import { randomBytes } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { AUTH_LIMITS, ErrorCode, daysToMillis } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { Clock } from '../../common/clock/clock';
import { REFRESH_TOKEN_BYTES } from './constants/auth.constants';
import { Hasher } from './ports/hasher';
import { RefreshTokenRepository } from './refresh-token.repository';

@Injectable()
export class RefreshTokenService {
  constructor(
    private readonly repository: RefreshTokenRepository,
    private readonly hasher: Hasher,
    private readonly clock: Clock,
  ) {}

  async issue(userId: string): Promise<string> {
    const raw = randomBytes(REFRESH_TOKEN_BYTES).toString('base64url');
    const expiresAt = new Date(
      this.clock.now().getTime() + daysToMillis(AUTH_LIMITS.refreshTokenDays),
    );
    await this.repository.create({ userId, tokenHash: this.hasher.hash(raw), expiresAt });
    return raw;
  }

  // Dùng một lần: thu hồi token cũ rồi cấp token mới, hạn 90 ngày tính lại từ lần dùng này.
  async consume(raw: string): Promise<string> {
    const now = this.clock.now();
    const record = await this.repository.findActive(this.hasher.hash(raw), now);
    if (!record || !(await this.repository.revoke(record.id, now))) {
      throw new AppError(ErrorCode.Unauthorized);
    }
    return record.userId;
  }
}
