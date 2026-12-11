import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  editJobSchema,
  extendJobSchema,
  UserRole,
  type EditJobInput,
  type EmployerJobDetail,
  type EmployerJobList,
  type ExtendJobInput,
  type JobActionResult,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { EmployerJobCommandService } from './employer-job-command.service';
import { EmployerJobEditService } from './employer-job-edit.service';
import { EmployerJobListService } from './employer-job-list.service';
import { listQuerySchema, type ListQuery } from './employer-jobs.query';

const NO_STORE_HEADER = 'Cache-Control';
const NO_STORE = 'no-store';
const OK = 200;

@ApiTags('employer-jobs')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard, RolesGuard)
@Roles(UserRole.Employer)
@Controller('employer/jobs')
export class EmployerJobsController {
  constructor(
    private readonly lists: EmployerJobListService,
    private readonly commands: EmployerJobCommandService,
    private readonly edits: EmployerJobEditService,
  ) {}

  @Get()
  @Header(NO_STORE_HEADER, NO_STORE)
  list(
    @Query(new ZodValidationPipe(listQuerySchema)) query: ListQuery,
    @CurrentViewer() viewer: Viewer,
  ): Promise<EmployerJobList> {
    return this.lists.list(viewer.userId, query.status);
  }

  @Get(':id')
  @Header(NO_STORE_HEADER, NO_STORE)
  detail(@Param('id') id: string, @CurrentViewer() viewer: Viewer): Promise<EmployerJobDetail> {
    return this.edits.getDetail(viewer.userId, id);
  }

  @Put(':id')
  edit(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(editJobSchema)) body: EditJobInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<JobActionResult> {
    return this.edits.edit(viewer.userId, id, body);
  }

  @Post(':id/fill')
  @HttpCode(OK)
  fill(@Param('id') id: string, @CurrentViewer() viewer: Viewer): Promise<JobActionResult> {
    return this.commands.fill(viewer.userId, id);
  }

  @Post(':id/extend')
  @HttpCode(OK)
  extend(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(extendJobSchema)) body: ExtendJobInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<JobActionResult> {
    return this.commands.extend(viewer.userId, id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentViewer() viewer: Viewer): Promise<JobActionResult> {
    return this.commands.remove(viewer.userId, id);
  }
}
