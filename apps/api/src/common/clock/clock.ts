import { Global, Injectable, Module } from '@nestjs/common';

// Nghiệp vụ lấy thời gian qua Clock, không gọi Date.now() trực tiếp, để test được.
export abstract class Clock {
  abstract now(): Date;
}

@Injectable()
export class SystemClock extends Clock {
  now(): Date {
    return new Date();
  }
}

@Global()
@Module({
  providers: [{ provide: Clock, useClass: SystemClock }],
  exports: [Clock],
})
export class ClockModule {}
