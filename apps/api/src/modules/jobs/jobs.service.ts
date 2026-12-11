import { Injectable } from '@nestjs/common';
import { LIST_LIMITS, type JobListPage, type JobListQuery } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { JobListRepository } from './job-list.repository';
import { toJobListItem } from './mappers/job-list.mapper';

@Injectable()
export class JobsService {
  constructor(
    private readonly repository: JobListRepository,
    private readonly clock: Clock,
  ) {}

  async listPublic(query: JobListQuery): Promise<JobListPage> {
    const { page, ...criteria } = query;
    const limit = LIST_LIMITS.pageSize;
    const offset = (page - 1) * limit;
    const { rows, total } = await this.repository.findPage({
      now: this.clock.now(),
      offset,
      limit,
      criteria,
    });
    return { items: rows.map(toJobListItem), total, page, hasMore: offset + rows.length < total };
  }
}
