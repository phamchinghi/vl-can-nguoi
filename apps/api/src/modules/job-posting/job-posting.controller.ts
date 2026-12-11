import { Body, Controller, Get, Header, HttpCode, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { createJobSchema, UserRole, type CreateJobResponse } from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { JobPostingService } from './job-posting.service';
import type { PostingInput, PostingSetup } from './job-posting.types';

const CREATED = 201;
const NO_STORE_HEADER = 'Cache-Control';
const NO_STORE = 'no-store';

@ApiTags('job-posting')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard, RolesGuard)
@Roles(UserRole.Employer)
@Controller()
export class JobPostingController {
  constructor(private readonly service: JobPostingService) {}

  @Get('employer/posting-setup')
  @Header(NO_STORE_HEADER, NO_STORE)
  setup(@CurrentViewer() viewer: Viewer): Promise<PostingSetup> {
    return this.service.getSetup(viewer);
  }

  @Post('jobs')
  @HttpCode(CREATED)
  create(
    @Body(new ZodValidationPipe(createJobSchema)) body: PostingInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<CreateJobResponse> {
    return this.service.create(viewer, body);
  }
}
