import { Global, Module } from '@nestjs/common';
import { AppConfigService } from '../../../config/app-config.service';
import { ENV_TOKEN, MIN_SECRET_LENGTH } from '../../../config/config.constants';
import { validateEnv } from '../../../config/env.schema';

export const TEST_ENV = validateEnv({
  DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
  REDIS_URL: 'redis://localhost:6379',
  JWT_ACCESS_SECRET: 'a'.repeat(MIN_SECRET_LENGTH),
  JWT_REFRESH_SECRET: 'b'.repeat(MIN_SECRET_LENGTH),
  OTP_PROVIDER: 'fake',
  S3_ENDPOINT: 'http://localhost:9090',
  S3_REGION: 'ap-southeast-1',
  S3_BUCKET: 'test',
  S3_ACCESS_KEY: 'k',
  S3_SECRET_KEY: 's',
  PUBLIC_WEB_URL: 'http://localhost:3000',
});

@Global()
@Module({
  providers: [{ provide: ENV_TOKEN, useValue: TEST_ENV }, AppConfigService],
  exports: [AppConfigService],
})
export class TestConfigModule {}
