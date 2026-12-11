import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { PostingGate } from '../job-posting/posting-gate.service';
import type { EmployerJobRecord, JobLifecyclePatch } from './employer-jobs.types';
import { planExtension } from './policies/extension.policy';

// Tính thay đổi vòng đời khi gia hạn: hạn mới, làm mới thời điểm, và A3 (hạn mức tin đang mở).
@Injectable()
export class ExtensionPlanner {
  constructor(
    private readonly gate: PostingGate,
    private readonly clock: Clock,
  ) {}

  async plan(record: EmployerJobRecord, days: number): Promise<JobLifecyclePatch> {
    const now = this.clock.now();
    const expiresAt = planExtension({
      status: record.status,
      isUrgent: record.content.isUrgent,
      expiresAt: record.expiresAt,
      firstActiveAt: record.firstActiveAt,
      days,
      now,
    });
    if (record.status === JobStatus.Expired) await this.gate.assertCanOpenAnother(record.ownerId);
    return { status: JobStatus.Active, expiresAt, refreshedAt: now, expiringReminderSentAt: null };
  }
}
