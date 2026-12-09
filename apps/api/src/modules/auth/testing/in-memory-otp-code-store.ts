import { Clock } from '../../../common/clock/clock';
import { TIME } from '@can-nguoi/shared';
import { OtpCodeStore } from '../ports/otp-code-store';

interface Entry {
  hash: string;
  expiresAt: number;
}

export class InMemoryOtpCodeStore extends OtpCodeStore {
  private readonly entries = new Map<string, Entry>();

  constructor(private readonly clock: Clock) {
    super();
  }

  async save(phone: string, codeHash: string, ttlSeconds: number): Promise<void> {
    const expiresAt = this.clock.now().getTime() + ttlSeconds * TIME.millisPerSecond;
    this.entries.set(phone, { hash: codeHash, expiresAt });
  }

  async find(phone: string): Promise<string | null> {
    const entry = this.entries.get(phone);
    if (!entry || entry.expiresAt <= this.clock.now().getTime()) return null;
    return entry.hash;
  }

  async remove(phone: string): Promise<void> {
    this.entries.delete(phone);
  }
}
