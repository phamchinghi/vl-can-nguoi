import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  refreshSchema,
  registerSchema,
  requestOtpSchema,
  verifyOtpSchema,
  type AuthenticatedResult,
  type AuthTokens,
  type OtpRequestResult,
  type RefreshInput,
  type RegisterInput,
  type RequestOtpInput,
  type VerifyOtpInput,
  type VerifyOtpResult,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';
import { OtpRequestService } from './otp-request.service';
import { RegistrationService } from './registration.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly otpRequests: OtpRequestService,
    private readonly auth: AuthService,
    private readonly registration: RegistrationService,
  ) {}

  @Post('otp/request')
  @HttpCode(HttpStatus.OK)
  requestOtp(
    @Body(new ZodValidationPipe(requestOtpSchema)) body: RequestOtpInput,
  ): Promise<OtpRequestResult> {
    return this.otpRequests.request(body.phone);
  }

  @Post('otp/verify')
  @HttpCode(HttpStatus.OK)
  verifyOtp(
    @Body(new ZodValidationPipe(verifyOtpSchema)) body: VerifyOtpInput,
  ): Promise<VerifyOtpResult> {
    return this.auth.verifyOtp(body.phone, body.code);
  }

  @Post('register')
  register(
    @Body(new ZodValidationPipe(registerSchema)) body: RegisterInput,
  ): Promise<AuthenticatedResult> {
    return this.registration.register(body);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refresh(@Body(new ZodValidationPipe(refreshSchema)) body: RefreshInput): Promise<AuthTokens> {
    return this.auth.refresh(body.refreshToken);
  }
}
