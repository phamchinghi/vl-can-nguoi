import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppConfigService } from '../../config/app-config.service';
import { CatalogModule } from '../catalog/catalog.module';
import { AccountService } from './account.service';
import { HmacHasher } from './adapters/hmac-hasher';
import { JwtTokenSigner } from './adapters/jwt-token-signer';
import { createOtpCodeGenerator, createOtpSender } from './adapters/otp-provider.factory';
import { RedisOtpCodeStore } from './adapters/redis-otp-code-store';
import { RedisOtpThrottleStore } from './adapters/redis-otp-throttle-store';
import { AuthController } from './auth.controller';
import { AccessTokenGuard } from './guards/access-token.guard';
import { AuthService } from './auth.service';
import { OtpCodeVault } from './otp-code-vault';
import { OtpDelivery } from './otp-delivery';
import { OtpRequestService } from './otp-request.service';
import { OtpVerifyService } from './otp-verify.service';
import { Hasher } from './ports/hasher';
import { OtpCodeGenerator } from './ports/otp-code-generator';
import { OtpCodeStore } from './ports/otp-code-store';
import { OtpSender } from './ports/otp-sender';
import { OtpThrottleStore } from './ports/otp-throttle-store';
import { TokenSigner } from './ports/token-signer';
import { RefreshTokenRepository } from './refresh-token.repository';
import { RefreshTokenService } from './refresh-token.service';
import { RegistrationService } from './registration.service';
import { SessionService } from './session.service';
import { UserRepository } from './user.repository';

@Module({
  imports: [JwtModule.register({}), CatalogModule],
  controllers: [AuthController],
  exports: [AccessTokenGuard, TokenSigner, UserRepository],
  providers: [
    AccessTokenGuard,
    AuthService,
    AccountService,
    RegistrationService,
    SessionService,
    RefreshTokenService,
    OtpRequestService,
    OtpVerifyService,
    OtpDelivery,
    OtpCodeVault,
    UserRepository,
    RefreshTokenRepository,
    { provide: TokenSigner, useClass: JwtTokenSigner },
    { provide: Hasher, useClass: HmacHasher },
    { provide: OtpCodeStore, useClass: RedisOtpCodeStore },
    { provide: OtpThrottleStore, useClass: RedisOtpThrottleStore },
    { provide: OtpSender, useFactory: createOtpSender, inject: [AppConfigService] },
    { provide: OtpCodeGenerator, useFactory: createOtpCodeGenerator, inject: [AppConfigService] },
  ],
})
export class AuthModule {}
