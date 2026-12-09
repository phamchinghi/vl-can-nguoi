import { Inject, Injectable } from '@nestjs/common';
import type { Redis } from 'ioredis';
import { REDIS_CLIENT } from '../../redis/redis.constants';
import { CONTACT_RATE_KEYS } from './contact.constants';
import type { ContactRateStore } from './contact.types';

const FIRST_HIT = 1;
const BLOCKED_VALUE = '1';

@Injectable()
export class RedisContactRateStore implements ContactRateStore {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async isBlocked(userId: string): Promise<boolean> {
    return (await this.redis.exists(CONTACT_RATE_KEYS.block(userId))) === FIRST_HIT;
  }

  async countQuery(userId: string, windowSeconds: number): Promise<number> {
    const key = CONTACT_RATE_KEYS.count(userId);
    const count = await this.redis.incr(key);
    if (count === FIRST_HIT) await this.redis.expire(key, windowSeconds);
    return count;
  }

  async block(userId: string, seconds: number): Promise<void> {
    await this.redis.set(CONTACT_RATE_KEYS.block(userId), BLOCKED_VALUE, 'EX', seconds);
  }
}
