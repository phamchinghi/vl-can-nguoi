import { TIME } from '@can-nguoi/shared';
import { Clock } from '../../../common/clock/clock';
import { OtpThrottleStore } from '../ports/otp-throttle-store';

interface Counter {
  count: number;
  expiresAt: number;
}

export class InMemoryOtpThrottleStore extends OtpThrottleStore {
  private readonly counters = new Map<string, Counter>();

  constructor(private readonly clock: Clock) {
    super();
  }

  async isLocked(phone: string): Promise<boolean> {
    return this.live(`lock:${phone}`) !== undefined;
  }

  async lock(phone: string, seconds: number): Promise<void> {
    this.set(`lock:${phone}`, 1, seconds);
  }

  async recordWrongAttempt(phone: string, windowSeconds: number): Promise<number> {
    return this.increment(`attempts:${phone}`, windowSeconds);
  }

  async resetAttempts(phone: string): Promise<void> {
    this.counters.delete(`attempts:${phone}`);
  }

  async acquireCooldown(phone: string, seconds: number): Promise<boolean> {
    if (this.live(`cooldown:${phone}`)) return false;
    this.set(`cooldown:${phone}`, 1, seconds);
    return true;
  }

  async releaseCooldown(phone: string): Promise<void> {
    this.counters.delete(`cooldown:${phone}`);
  }

  async countDailySends(phone: string): Promise<number> {
    return this.live(`sends:${phone}`)?.count ?? 0;
  }

  async recordDailySend(phone: string, windowSeconds: number): Promise<void> {
    this.increment(`sends:${phone}`, windowSeconds);
  }

  private live(key: string): Counter | undefined {
    const counter = this.counters.get(key);
    return counter && counter.expiresAt > this.clock.now().getTime() ? counter : undefined;
  }

  private set(key: string, count: number, seconds: number): void {
    const expiresAt = this.clock.now().getTime() + seconds * TIME.millisPerSecond;
    this.counters.set(key, { count, expiresAt });
  }

  private increment(key: string, windowSeconds: number): number {
    const current = this.live(key);
    if (!current) this.set(key, 1, windowSeconds);
    else current.count += 1;
    return this.live(key)?.count ?? 0;
  }
}
