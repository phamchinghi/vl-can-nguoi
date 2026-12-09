export abstract class OtpSender {
  abstract send(phone: string, code: string): Promise<void>;
}
