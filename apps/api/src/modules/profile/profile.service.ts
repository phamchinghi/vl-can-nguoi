import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, UserRole, type ProfileView, type UpdateProfileInput } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { EmployerActiveJobsService } from '../employer-jobs/employer-active-jobs.service';
import { CatalogChecker } from './catalog-checker';
import { toProfileView } from './mappers/profile.mapper';
import { PROFILE_STORE } from './profile.tokens';
import type { ProfileRecord, ProfileStore } from './profile.types';

function unique(ids: string[]): string[] {
  return [...new Set(ids)];
}

@Injectable()
export class ProfileService {
  constructor(
    @Inject(PROFILE_STORE) private readonly store: ProfileStore,
    private readonly catalog: CatalogChecker,
    private readonly activeJobs: EmployerActiveJobsService,
  ) {}

  async get(userId: string): Promise<ProfileView> {
    return this.toView(await this.load(userId));
  }

  // FN-03 A1: dữ liệu sai thì không lưu. Ngành và khu vực phải thuộc danh mục.
  async update(userId: string, input: UpdateProfileInput): Promise<ProfileView> {
    await this.load(userId);
    const categories = unique(input.interestCategoryIds);
    const areas = unique(input.interestAreaIds);
    await this.catalog.assertValid({ areaId: input.areaId, categories, areas });
    const saved = await this.store.save(userId, {
      displayName: input.displayName,
      areaId: input.areaId,
      zaloPhone: input.zaloPhone ?? null,
      facebookUrl: input.facebookUrl ?? null,
      interestCategoryIds: categories,
      interestAreaIds: areas,
    });
    return this.toView(saved);
  }

  private async load(userId: string): Promise<ProfileRecord> {
    const record = await this.store.find(userId);
    if (!record) throw new AppError(ErrorCode.Unauthorized);
    return record;
  }

  private async toView(record: ProfileRecord): Promise<ProfileView> {
    const isEmployer = record.role === UserRole.Employer;
    return toProfileView(record, isEmployer ? await this.activeJobs.count(record.id) : 0);
  }
}
