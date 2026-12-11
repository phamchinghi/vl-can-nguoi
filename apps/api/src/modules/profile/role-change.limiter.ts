import { Injectable } from '@nestjs/common';
import { AUTH_LIMITS, ErrorCode, hoursToSeconds } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { RoleChangeLog } from './ports/role-change-log';

const WINDOW_SECONDS = hoursToSeconds(AUTH_LIMITS.roleChangeWindowHours);

// FN-03 A3: tối đa 3 lần đổi vai trò trong 24 giờ.
@Injectable()
export class RoleChangeLimiter {
  constructor(private readonly log: RoleChangeLog) {}

  async assertAllowed(userId: string): Promise<void> {
    if ((await this.log.count(userId)) >= AUTH_LIMITS.roleChangesPerDay) {
      throw new AppError(ErrorCode.RoleChangeLimitReached);
    }
  }

  record(userId: string): Promise<void> {
    return this.log.record(userId, WINDOW_SECONDS);
  }
}
