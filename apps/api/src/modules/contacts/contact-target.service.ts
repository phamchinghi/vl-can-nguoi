import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { isRecruiting } from '../jobs/job-detail-rules';
import { CONTACT_SOURCE } from './contact.tokens';
import type { ContactSource, ContactTarget } from './contact.types';

// FN-11 điều kiện trước: chỉ tin Đang tuyển mới có liên hệ (FN-10 AC-01).
@Injectable()
export class ContactTargetService {
  constructor(
    @Inject(CONTACT_SOURCE) private readonly source: ContactSource,
    private readonly clock: Clock,
  ) {}

  async loadRecruiting(jobId: string): Promise<ContactTarget> {
    const target = await this.source.findTarget(jobId);
    if (!target || !isRecruiting(target, this.clock.now()))
      throw new AppError(ErrorCode.JobNotFound);
    return target;
  }
}
