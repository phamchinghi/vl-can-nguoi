import { Injectable } from '@nestjs/common';
import {
  buildShareMessage,
  buildShareSummary,
  buildShareUrl,
  type JobShareResponse,
} from '@can-nguoi/shared';
import { AppConfigService } from '../../config/app-config.service';
import type { JobDetailRow } from '../jobs/job-detail.types';

@Injectable()
export class ShareLinkService {
  constructor(private readonly config: AppConfigService) {}

  // BR-33: chỉ tiêu đề, lương, ca, khu vực; không có liên hệ.
  build(job: JobDetailRow): JobShareResponse {
    const url = buildShareUrl(this.config.get('PUBLIC_WEB_URL'), job.id, job.title);
    const summary = buildShareSummary(job);
    return { url, message: buildShareMessage(job.title, summary, url) };
  }
}
