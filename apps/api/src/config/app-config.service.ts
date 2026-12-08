import { Inject, Injectable } from '@nestjs/common';
import { ENV_TOKEN } from './config.constants';
import type { Env } from './env.schema';

@Injectable()
export class AppConfigService {
  constructor(@Inject(ENV_TOKEN) private readonly env: Env) {}

  get<K extends keyof Env>(key: K): Env[K] {
    return this.env[key];
  }

  get isProduction(): boolean {
    return this.env.NODE_ENV === 'production';
  }
}
