import { Global, Module } from '@nestjs/common';
import { AppConfigService } from './app-config.service';
import { ENV_TOKEN } from './config.constants';
import { validateEnv } from './env.schema';

@Global()
@Module({
  providers: [{ provide: ENV_TOKEN, useFactory: () => validateEnv(process.env) }, AppConfigService],
  exports: [AppConfigService],
})
export class ConfigModule {}
