import { TIME } from '@can-nguoi/shared';
import { Clock } from '../../../common/clock/clock';
import type { ContactRateStore } from '../contact.types';

export class InMemoryContactRateStore implements ContactRateStore {
  private readonly hits = new Map<string, number[]>();
  private readonly blockedUntil = new Map<string, number>();

  constructor(private readonly clock: Clock) {}

  async isBlocked(userId: string): Promise<boolean> {
    return (this.blockedUntil.get(userId) ?? 0) > this.clock.now().getTime();
  }

  async countQuery(userId: string, windowSeconds: number): Promise<number> {
    const now = this.clock.now().getTime();
    const windowStart = now - windowSeconds * TIME.millisPerSecond;
    const recent = (this.hits.get(userId) ?? []).filter((time) => time > windowStart);
    recent.push(now);
    this.hits.set(userId, recent);
    return recent.length;
  }

  async block(userId: string, seconds: number): Promise<void> {
    this.blockedUntil.set(userId, this.clock.now().getTime() + seconds * TIME.millisPerSecond);
  }
}
