import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { AppConfigService } from '../config/app-config.service';
import { REDACTED_LOG_PATHS, REDACTED_PLACEHOLDER } from './log-redaction';

@Module({
  imports: [
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        pinoHttp: {
          level: config.isProduction ? 'info' : 'debug',
          redact: { paths: REDACTED_LOG_PATHS, censor: REDACTED_PLACEHOLDER },
          transport: config.isProduction ? undefined : { target: 'pino-pretty' },
        },
      }),
    }),
  ],
})
export class LoggingModule {}
