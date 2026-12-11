import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ErrorCode, type UserRole } from '@can-nguoi/shared';
import { AppError } from '../../../common/errors/app-error';
import { ROLES_METADATA_KEY } from './roles.decorator';
import type { ViewerRequest } from './viewer';

// Chạy sau AccessTokenGuard: kiểm vai trò ở máy chủ, không tin giao diện.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowed = this.reflector.getAllAndOverride<UserRole[] | undefined>(ROLES_METADATA_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const viewer = context.switchToHttp().getRequest<ViewerRequest>().viewer;
    if (!allowed || (viewer && allowed.includes(viewer.role))) return true;
    throw new AppError(ErrorCode.Forbidden);
  }
}
