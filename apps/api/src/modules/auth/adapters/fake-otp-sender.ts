import { Injectable } from '@nestjs/common';
import { OtpSender } from '../ports/otp-sender';

// Dev/test: không gửi gì và không ghi OTP ra đâu cả; mã dev cố định là DEV_OTP_CODE.
@Injectable()
export class FakeOtpSender extends OtpSender {
  async send(): Promise<void> {
    return Promise.resolve();
  }
}
