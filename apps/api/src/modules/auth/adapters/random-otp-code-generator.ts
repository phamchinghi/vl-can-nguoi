import { randomInt } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { OTP_CODE_MAX_EXCLUSIVE, OTP_CODE_MIN } from '../constants/auth.constants';
import { OtpCodeGenerator } from '../ports/otp-code-generator';

@Injectable()
export class RandomOtpCodeGenerator extends OtpCodeGenerator {
  generate(): string {
    return String(randomInt(OTP_CODE_MIN, OTP_CODE_MAX_EXCLUSIVE));
  }
}
