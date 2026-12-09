import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AUTH_LIMITS, ErrorCode, minutesToSeconds, type UserRole } from '@can-nguoi/shared';
import { AppError } from '../../../common/errors/app-error';
import { AppConfigService } from '../../../config/app-config.service';
import { TokenType } from '../constants/auth.constants';
import { TokenSigner, type AccessClaims } from '../ports/token-signer';

interface TokenPayload {
  typ: TokenType;
  sub?: string;
  role?: UserRole;
  phone?: string;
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

  readAccess(token: string): AccessClaims {
    const { typ, sub, role } = this.verify(token);
    if (typ !== TokenType.Access || !sub || !role) throw new AppError(ErrorCode.Unauthorized);
    return { userId: sub, role };
  }

  readRegistration(token: string): string {
    const { typ, phone } = this.verify(token);
    if (typ !== TokenType.Registration || !phone) throw new AppError(ErrorCode.Unauthorized);
    return phone;
  }

  private verify(token: string): TokenPayload {
    try {
      return this.jwt.verify<TokenPayload>(token, { secret: this.secret });
    } catch {
      throw new AppError(ErrorCode.Unauthorized);
    }
  }

  private get secret(): string {
    return this.config.get('JWT_ACCESS_SECRET');
  }
}
