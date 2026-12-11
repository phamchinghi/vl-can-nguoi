import { Controller, HttpCode, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { jobIdParamSchema, type JobIdParam, type JobShareResponse } from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { ShareService } from './share.service';

const OK = 200;

@ApiTags('sharing')
@Controller('jobs/:id/shares')
export class ShareController {
  constructor(private readonly service: ShareService) {}

  @Post()
  @HttpCode(OK)
  share(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
  ): Promise<JobShareResponse> {
    return this.service.share(params.id);
  }
}
