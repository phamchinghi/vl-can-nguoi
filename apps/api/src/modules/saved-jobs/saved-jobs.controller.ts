import { Controller, Delete, Get, HttpCode, Param, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  jobIdParamSchema,
  type JobIdParam,
  type SavedJobIds,
  type SavedJobList,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { SavedJobsService } from './saved-jobs.service';

const NO_CONTENT = 204;

@ApiTags('saved-jobs')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard)
@Controller('saved-jobs')
export class SavedJobsController {
  constructor(private readonly service: SavedJobsService) {}

  @Get()
  list(@CurrentViewer() viewer: Viewer): Promise<SavedJobList> {
    return this.service.list(viewer.userId);
  }

  @Get('ids')
  listIds(@CurrentViewer() viewer: Viewer): Promise<SavedJobIds> {
    return this.service.listIds(viewer.userId);
  }

  @Delete('stopped')
  @HttpCode(NO_CONTENT)
  async clearStopped(@CurrentViewer() viewer: Viewer): Promise<void> {
    await this.service.clearStopped(viewer.userId);
  }

  @Put(':id')
  @HttpCode(NO_CONTENT)
  async save(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
    @CurrentViewer() viewer: Viewer,
  ): Promise<void> {
    await this.service.save(viewer.userId, params.id);
  }

  @Delete(':id')
  @HttpCode(NO_CONTENT)
  async unsave(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
    @CurrentViewer() viewer: Viewer,
  ): Promise<void> {
    await this.service.unsave(viewer.userId, params.id);
  }
}
