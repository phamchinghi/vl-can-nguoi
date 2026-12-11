import { Inject, Injectable } from '@nestjs/common';
import {
  ActiveJobsAction,
  ErrorCode,
  UserRole,
  type ChangeRoleInput,
  type ChangeRoleResult,
} from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { EmployerActiveJobsService } from '../employer-jobs/employer-active-jobs.service';
import { toSessionUser } from './mappers/profile.mapper';
import { PROFILE_STORE } from './profile.tokens';
import type { ProfileStore } from './profile.types';
import { RoleChangeLimiter } from './role-change.limiter';

@Injectable()
export class RoleChangeService {
  constructor(
    @Inject(PROFILE_STORE) private readonly store: ProfileStore,
    private readonly limiter: RoleChangeLimiter,
    private readonly activeJobs: EmployerActiveJobsService,
  ) {}

  // Đổi vai trò không xóa dữ liệu nào; chỉ tin Đang tuyển có thể được đóng nếu người dùng chọn.
  async change(userId: string, input: ChangeRoleInput): Promise<ChangeRoleResult> {
    const current = await this.store.find(userId);
    if (!current || current.role === UserRole.Admin) throw new AppError(ErrorCode.Forbidden);
    if (current.role === input.role) return { user: toSessionUser(current) };
    await this.limiter.assertAllowed(userId);
    if (current.role === UserRole.Employer && input.activeJobsAction === ActiveJobsAction.Close) {
      await this.activeJobs.closeAll(userId);
    }
    const updated = await this.store.setRole(userId, input.role);
    await this.limiter.record(userId);
    return { user: toSessionUser(updated) };
  }
}
