import { Injectable } from '@nestjs/common';
import { AuthStatus, type AuthenticatedResult, type RegisterInput } from '@can-nguoi/shared';
import { AccountService } from './account.service';
import { toSessionUser } from './mappers/session-user.mapper';
import { TokenSigner } from './ports/token-signer';
import { SessionService } from './session.service';

@Injectable()
export class RegistrationService {
  constructor(
    private readonly signer: TokenSigner,
    private readonly accounts: AccountService,
    private readonly sessions: SessionService,
  ) {}

  // A8: tài khoản chỉ được tạo ở bước này, sau khi OTP đã được xác thực.
  async register(input: RegisterInput): Promise<AuthenticatedResult> {
    const phone = this.signer.readRegistration(input.registrationToken);
    const account = await this.accounts.create(phone, input);
    const tokens = await this.sessions.start(account);
    return { status: AuthStatus.Authenticated, tokens, user: toSessionUser(account) };
  }
}
