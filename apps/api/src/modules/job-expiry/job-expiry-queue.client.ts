import { Injectable, OnApplicationShutdown, OnApplicationBootstrap } from '@nestjs/common';
import { JOB_EXPIRY_LIMITS, TIME } from '@can-nguoi/shared';
import { Queue, Worker } from 'bullmq';
import { Redis } from 'ioredis';
import { JOB_NAMES, QUEUE_NAMES } from '../../common/queue/queue-names';
import { AppConfigService } from '../../config/app-config.service';
import { JobExpiryService } from './job-expiry.service';

const SWEEP_EVERY_MILLIS =
  JOB_EXPIRY_LIMITS.sweepEveryMinutes * TIME.secondsPerMinute * TIME.millisPerSecond;
const SCHEDULER_ID = 'job-expiry-sweep';

// BullMQ cần kết nối riêng không giới hạn số lần thử lại của lệnh.
function createConnection(config: AppConfigService): Redis {
  return new Redis(config.get('REDIS_URL'), { maxRetriesPerRequest: null });
}

// Lập lịch quét hết hạn và nhắc người tuyển mỗi 15 phút (FN-21). Không chạy khi test.
@Injectable()
export class JobExpiryQueueClient implements OnApplicationBootstrap, OnApplicationShutdown {
  private queue?: Queue;
  private worker?: Worker;

  constructor(
    private readonly config: AppConfigService,
    private readonly expiry: JobExpiryService,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (this.config.get('NODE_ENV') === 'test') return;
    this.queue = new Queue(QUEUE_NAMES.jobExpiry, { connection: createConnection(this.config) });
    await this.queue.upsertJobScheduler(
      SCHEDULER_ID,
      { every: SWEEP_EVERY_MILLIS },
      { name: JOB_NAMES.sweepJobs },
    );
    this.worker = new Worker(QUEUE_NAMES.jobExpiry, () => this.expiry.sweep(), {
      connection: createConnection(this.config),
    });
  }

  async onApplicationShutdown(): Promise<void> {
    await this.worker?.close();
    await this.queue?.close();
  }
}
