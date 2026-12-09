import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AUTH_LIMITS, ErrorCode, minutesToSeconds } from '@can-nguoi/shared';
import { AppError } from '../../../common/errors/app-error';
import { AppConfigService } from '../../../config/app-config.service';
import { TokenType } from '../constants/auth.constants';
import { TokenSigner, type AccessClaims } from '../ports/token-signer';

interface RegistrationPayload {
  typ: TokenType;
  phone: string;
}

@Injectable()
export class JwtTokenSigner extends TokenSigner {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: AppConfigService,
  ) {
    super();
  }

  signAccess({ userId, role }: AccessClaims): string {
    const expiresIn = minutesToSeconds(AUTH_LIMITS.accessTokenMinutes);
    return this.jwt.sign(
      { typ: TokenType.Access, role },
      { subject: userId, secret: this.secret, expiresIn },
    );
  }

  signRegistration(phone: string): string {
    const expiresIn = minutesToSeconds(AUTH_LIMITS.registrationTokenMinutes);
    return this.jwt.sign(
      { typ: TokenType.Registration, phone },
      { secret: this.secret, expiresIn },
    );
  }

  readRegistration(token: string): string {
    const payload = this.verify(token);
    if (payload.typ !== TokenType.Registration) throw new AppError(ErrorCode.Unauthorized);
    return payload.phone;
  }

  private verify(token: string): RegistrationPayload {
    try {
      return this.jwt.verify<RegistrationPayload>(token, { secret: this.secret });
    } catch {
      throw new AppError(ErrorCode.Unauthorized);
    }
  }

  private get secret(): string {
    return this.config.get('JWT_ACCESS_SECRET');
  }
}
