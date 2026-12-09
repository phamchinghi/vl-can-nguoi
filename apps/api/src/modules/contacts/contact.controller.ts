import { Body, Controller, Get, Header, HttpCode, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  contactClickBodySchema,
  jobIdParamSchema,
  type ContactClickBody,
  type JobContact,
  type JobIdParam,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { CACHE_CONTROL_HEADER, NO_STORE } from './contact.constants';
import { ContactService } from './contact.service';

const NO_CONTENT = 204;

// BR-33: nơi duy nhất trả liên hệ, bắt buộc đăng nhập.
@ApiTags('contacts')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard)
@Controller('jobs/:id/contact')
export class ContactController {
  constructor(private readonly service: ContactService) {}

  @Get()
  @Header(CACHE_CONTROL_HEADER, NO_STORE)
  get(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
    @CurrentViewer() viewer: Viewer,
  ): Promise<JobContact> {
    return this.service.getContact(viewer, params.id);
  }

  @Post('clicks')
  @HttpCode(NO_CONTENT)
  async click(
    @Param(new ZodValidationPipe(jobIdParamSchema)) params: JobIdParam,
    @Body(new ZodValidationPipe(contactClickBodySchema)) body: ContactClickBody,
    @CurrentViewer() viewer: Viewer,
  ): Promise<void> {
    await this.service.recordClick(viewer, params.id, body.channel);
  }
}
