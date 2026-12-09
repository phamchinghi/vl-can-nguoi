import { Injectable } from '@nestjs/common';
import {
  AccountStatus,
  AuthStatus,
  ErrorCode,
  type AuthTokens,
  type VerifyOtpResult,
} from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import type { AccountRecord } from './account.types';
import { toSessionUser } from './mappers/session-user.mapper';
import { OtpVerifyService } from './otp-verify.service';
import { SessionService } from './session.service';
import { UserRepository } from './user.repository';

@Injectable()
export class AuthService {
  constructor(
    private readonly otp: OtpVerifyService,
    private readonly users: UserRepository,
    private readonly sessions: SessionService,
  ) {}

  async verifyOtp(phone: string, code: string): Promise<VerifyOtpResult> {
    await this.otp.verify(phone, code);
    const account = await this.users.findByPhone(phone);
    if (!account) {
      return {
        status: AuthStatus.RegistrationRequired,
        registrationToken: this.sessions.issueRegistrationToken(phone),
      };
    }
    return this.login(account);
  }

  refresh(refreshToken: string): Promise<AuthTokens> {
    return this.sessions.refresh(refreshToken);
  }

  private async login(account: AccountRecord): Promise<VerifyOtpResult> {
    if (account.status === AccountStatus.Locked) {
      throw new AppError(ErrorCode.AccountLocked, { params: { reason: account.lockReason ?? '' } });
    }
    const tokens = await this.sessions.start(account);
    return { status: AuthStatus.Authenticated, tokens, user: toSessionUser(account) };
  }
}
