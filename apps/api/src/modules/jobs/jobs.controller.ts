import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  jobIdParamSchema,
  jobListQuerySchema,
  type JobDetailResponse,
  type JobIdParam,
  type JobListPage,
  type JobListQuery,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { JobDetailService } from './job-detail.service';
import { JobsService } from './jobs.service';

@ApiTags('jobs')
@Controller('jobs')
export class JobsController {
  constructor(
    private readonly service: JobsService,
    private readonly detailService: JobDetailService,
  ) {}

  @Get()
  list(
    @Query(new ZodValidationPipe(jobListQuerySchema)) query: JobListQuery,
  ): Promise<JobListPage> {
    return this.service.listPublic(query.page);
  }

  @Get(':id')
  detail(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
  ): Promise<JobDetailResponse> {
    return this.detailService.getPublicDetail(params.id);
  }
}
