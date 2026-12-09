import { AppConfigService } from '../../../config/app-config.service';
import { DEV_OTP_CODE } from '../constants/auth.constants';
import { OtpCodeGenerator } from '../ports/otp-code-generator';
import { OtpSender } from '../ports/otp-sender';
import { FakeOtpSender } from './fake-otp-sender';
import { FixedOtpCodeGenerator } from './fixed-otp-code-generator';
import { RandomOtpCodeGenerator } from './random-otp-code-generator';

const SMS_NOT_READY = 'OTP_PROVIDER=sms chưa được cấu hình (Giai đoạn 6.5)';

export function createOtpSender(config: AppConfigService): OtpSender {
  if (config.get('OTP_PROVIDER') === 'fake') return new FakeOtpSender();
  throw new Error(SMS_NOT_READY);
}

export function createOtpCodeGenerator(config: AppConfigService): OtpCodeGenerator {
  if (config.get('OTP_PROVIDER') === 'fake') return new FixedOtpCodeGenerator(DEV_OTP_CODE);
  return new RandomOtpCodeGenerator();
}
