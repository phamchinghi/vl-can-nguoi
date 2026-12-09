import { OtpSender } from '../ports/otp-sender';

export class RecordingOtpSender extends OtpSender {
  readonly sentTo: string[] = [];
  shouldFail = false;

  async send(phone: string): Promise<void> {
    if (this.shouldFail) throw new Error('provider down');
    this.sentTo.push(phone);
  }
}
