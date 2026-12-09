import { OtpCodeGenerator } from '../ports/otp-code-generator';

export class FixedOtpCodeGenerator extends OtpCodeGenerator {
  constructor(private readonly code: string) {
    super();
  }

  generate(): string {
    return this.code;
  }
}
