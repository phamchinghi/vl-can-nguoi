import { Inject, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { REDIS_CLIENT } from '../../../redis/redis.constants';
import { OTP_KEYS } from '../constants/auth.constants';
import { OtpCodeStore } from '../ports/otp-code-store';

@Injectable()
export class RedisOtpCodeStore extends OtpCodeStore {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {
    super();
  }

  async save(phone: string, codeHash: string, ttlSeconds: number): Promise<void> {
    await this.redis.set(OTP_KEYS.code(phone), codeHash, 'EX', ttlSeconds);
  }

  find(phone: string): Promise<string | null> {
    return this.redis.get(OTP_KEYS.code(phone));
  }

  async remove(phone: string): Promise<void> {
    await this.redis.del(OTP_KEYS.code(phone));
  }
}
