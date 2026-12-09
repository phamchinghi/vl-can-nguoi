export abstract class OtpCodeStore {
  abstract save(phone: string, codeHash: string, ttlSeconds: number): Promise<void>;
  abstract find(phone: string): Promise<string | null>;
  abstract remove(phone: string): Promise<void>;
}
