import { Injectable } from '@nestjs/common';
import { AccountStatus, ErrorCode, type AuthTokens } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import type { AccountRecord } from './account.types';
import { TokenSigner } from './ports/token-signer';
import { RefreshTokenService } from './refresh-token.service';
import { UserRepository } from './user.repository';

@Injectable()
export class SessionService {
  constructor(
    private readonly signer: TokenSigner,
    private readonly refreshTokens: RefreshTokenService,
    private readonly users: UserRepository,
  ) {}

  async start(account: AccountRecord): Promise<AuthTokens> {
    const accessToken = this.signer.signAccess({ userId: account.id, role: account.role });
    const refreshToken = await this.refreshTokens.issue(account.id);
    return { accessToken, refreshToken };
  }

  async refresh(rawRefreshToken: string): Promise<AuthTokens> {
    const userId = await this.refreshTokens.consume(rawRefreshToken);
    const account = await this.users.findById(userId);
    if (!account || account.status !== AccountStatus.Active)
      throw new AppError(ErrorCode.Unauthorized);
    return this.start(account);
  }

  issueRegistrationToken(phone: string): string {
    return this.signer.signRegistration(phone);
  }
}
