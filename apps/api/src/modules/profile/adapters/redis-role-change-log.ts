import { Inject, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { REDIS_CLIENT } from '../../../redis/redis.constants';
import { RoleChangeLog } from '../ports/role-change-log';

const FIRST_HIT = 1;

@Injectable()
export class RedisRoleChangeLog extends RoleChangeLog {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {
    super();
  }

  async count(userId: string): Promise<number> {
    return Number((await this.redis.get(this.key(userId))) ?? 0);
  }

  // Cửa sổ đếm bắt đầu từ lần đổi đầu tiên.
  async record(userId: string, windowSeconds: number): Promise<void> {
    const key = this.key(userId);
    const count = await this.redis.incr(key);
    if (count === FIRST_HIT) await this.redis.expire(key, windowSeconds);
  }

  private key(userId: string): string {
    return `role-change:${userId}`;
  }
}
