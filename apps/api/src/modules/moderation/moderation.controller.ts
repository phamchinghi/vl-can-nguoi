import { Body, Controller, Get, Header, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  jobIdParamSchema,
  moderationActionSchema,
  UserRole,
  type JobIdParam,
  type ModerationActionInput,
  type ModerationDetail,
  type ModerationQueue,
  type ModerationResult,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { ModerationDecisionService } from './moderation-decision.service';
import { ModerationQueueService } from './moderation-queue.service';

const idPipe = new ZodValidationPipe(jobIdParamSchema);
const NO_STORE = 'no-store';

@ApiTags('moderation')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard, RolesGuard)
@Roles(UserRole.Admin)
@Controller('admin/moderation')
export class ModerationController {
  constructor(
    private readonly queue: ModerationQueueService,
    private readonly decisions: ModerationDecisionService,
  ) {}

  @Get('queue')
  @Header('Cache-Control', NO_STORE)
  list(): Promise<ModerationQueue> {
    return this.queue.list();
  }

  @Get('items/:id')
  @Header('Cache-Control', NO_STORE)
  detail(@Param(idPipe) params: JobIdParam): Promise<ModerationDetail> {
    return this.queue.detail(params.id);
  }

  @Post('items/:id/actions')
  decide(
    @Param(idPipe) params: JobIdParam,
    @Body(new ZodValidationPipe(moderationActionSchema)) input: ModerationActionInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<ModerationResult> {
    return this.decisions.decide({ adminId: viewer.userId, jobId: params.id, input });
  }
}
