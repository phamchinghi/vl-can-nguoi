import { Injectable } from '@nestjs/common';
import { OtpCodeVault } from './otp-code-vault';
import { OtpCodeGenerator } from './ports/otp-code-generator';
import { OtpSender } from './ports/otp-sender';

@Injectable()
export class OtpDelivery {
  constructor(
    private readonly generator: OtpCodeGenerator,
    private readonly sender: OtpSender,
    private readonly vault: OtpCodeVault,
  ) {}

  async deliver(phone: string): Promise<void> {
    const code = this.generator.generate();
    await this.vault.put(phone, code);
    await this.sender.send(phone, code);
  }
}
