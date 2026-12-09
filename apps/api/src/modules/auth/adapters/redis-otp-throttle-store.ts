import { Inject, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { REDIS_CLIENT } from '../../../redis/redis.constants';
import { OTP_KEYS } from '../constants/auth.constants';
import { OtpThrottleStore } from '../ports/otp-throttle-store';

const FLAG = '1';
const FIRST_HIT = 1;

@Injectable()
export class RedisOtpThrottleStore extends OtpThrottleStore {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {
    super();
  }

  async isLocked(phone: string): Promise<boolean> {
    return (await this.redis.exists(OTP_KEYS.lock(phone))) === 1;
  }

  async lock(phone: string, seconds: number): Promise<void> {
    await this.redis.set(OTP_KEYS.lock(phone), FLAG, 'EX', seconds);
  }

  recordWrongAttempt(phone: string, windowSeconds: number): Promise<number> {
    return this.increment(OTP_KEYS.attempts(phone), windowSeconds);
  }

  async resetAttempts(phone: string): Promise<void> {
    await this.redis.del(OTP_KEYS.attempts(phone));
  }

  async acquireCooldown(phone: string, seconds: number): Promise<boolean> {
    const reply = await this.redis.set(OTP_KEYS.cooldown(phone), FLAG, 'EX', seconds, 'NX');
    return reply === 'OK';
  }

  async releaseCooldown(phone: string): Promise<void> {
    await this.redis.del(OTP_KEYS.cooldown(phone));
  }

  async countDailySends(phone: string): Promise<number> {
    return Number((await this.redis.get(OTP_KEYS.dailySends(phone))) ?? 0);
  }

  async recordDailySend(phone: string, windowSeconds: number): Promise<void> {
    await this.increment(OTP_KEYS.dailySends(phone), windowSeconds);
  }

  // Cửa sổ đếm bắt đầu từ lần đếm đầu tiên.
  private async increment(key: string, windowSeconds: number): Promise<number> {
    const count = await this.redis.incr(key);
    if (count === FIRST_HIT) await this.redis.expire(key, windowSeconds);
    return count;
  }
}
