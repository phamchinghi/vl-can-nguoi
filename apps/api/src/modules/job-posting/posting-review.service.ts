import { Inject, Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { resolveInitialStatus } from '../jobs/job-state-machine';
import { SUSPICIOUS_KEYWORD_SOURCE } from './job-posting.tokens';
import type { PostingInput, SuspiciousKeywordSource } from './job-posting.types';
import { containsSuspicious } from './policies/suspicious-text.policy';

// A1: quét từ khóa đáng ngờ trong tiêu đề và mô tả để chọn trạng thái ban đầu.
@Injectable()
export class PostingReview {
  constructor(
    @Inject(SUSPICIOUS_KEYWORD_SOURCE) private readonly keywords: SuspiciousKeywordSource,
  ) {}

  async resolveStatus(input: PostingInput): Promise<JobStatus> {
    const texts = [input.title, input.description ?? ''];
    const isSuspicious = containsSuspicious(texts, await this.keywords.listActive());
    return resolveInitialStatus(isSuspicious);
  }
}
