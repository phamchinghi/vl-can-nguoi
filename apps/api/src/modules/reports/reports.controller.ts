import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  createReportSchema,
  jobIdParamSchema,
  type CreateReportInput,
  type JobIdParam,
  type ReportResult,
  type ReportStatusView,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { ReportsService } from './reports.service';

const idPipe = new ZodValidationPipe(jobIdParamSchema);

@ApiTags('reports')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard)
@Controller('jobs/:id/reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  @Get('mine')
  status(
    @Param(idPipe) params: JobIdParam,
    @CurrentViewer() viewer: Viewer,
  ): Promise<ReportStatusView> {
    return this.service.status(viewer.userId, params.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  submit(
    @Param(idPipe) params: JobIdParam,
    @Body(new ZodValidationPipe(createReportSchema)) body: CreateReportInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<ReportResult> {
    return this.service.submit(viewer.userId, params.id, body);
  }
}
