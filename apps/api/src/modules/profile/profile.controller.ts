import { Body, Controller, Get, HttpCode, HttpStatus, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  changeRoleSchema,
  updateProfileSchema,
  type ChangeRoleInput,
  type ChangeRoleResult,
  type ProfileView,
  type UpdateProfileInput,
} from '@can-nguoi/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { CurrentViewer, type Viewer } from '../auth/guards/viewer';
import { ProfileService } from './profile.service';
import { RoleChangeService } from './role-change.service';

@ApiTags('profile')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard)
@Controller('me')
export class ProfileController {
  constructor(
    private readonly profile: ProfileService,
    private readonly roleChange: RoleChangeService,
  ) {}

  @Get('profile')
  get(@CurrentViewer() viewer: Viewer): Promise<ProfileView> {
    return this.profile.get(viewer.userId);
  }

  @Put('profile')
  update(
    @Body(new ZodValidationPipe(updateProfileSchema)) body: UpdateProfileInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<ProfileView> {
    return this.profile.update(viewer.userId, body);
  }

  @Post('role')
  @HttpCode(HttpStatus.OK)
  changeRole(
    @Body(new ZodValidationPipe(changeRoleSchema)) body: ChangeRoleInput,
    @CurrentViewer() viewer: Viewer,
  ): Promise<ChangeRoleResult> {
    return this.roleChange.change(viewer.userId, body);
  }
}
