import { Inject, Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { EmployerJobCommandService } from './employer-job-command.service';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import type { EmployerJobStore } from './employer-jobs.types';

// FN-03 A2: người tuyển đổi vai trò khi còn tin Đang tuyển.
@Injectable()
export class EmployerActiveJobsService {
  constructor(
    @Inject(EMPLOYER_JOB_STORE) private readonly store: EmployerJobStore,
    private readonly commands: EmployerJobCommandService,
  ) {}

  async count(ownerId: string): Promise<number> {
    const counts = await this.store.countByStatus(ownerId);
    return counts[JobStatus.Active] ?? 0;
  }

  // Đóng = chuyển sang Đã tuyển đủ, đi qua máy trạng thái như thao tác của người tuyển.
  async closeAll(ownerId: string): Promise<void> {
    const rows = await this.store.listByOwner(ownerId, JobStatus.Active);
    for (const row of rows) {
      await this.commands.fill(ownerId, row.id);
    }
  }
}
