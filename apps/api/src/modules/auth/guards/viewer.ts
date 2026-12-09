import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { UserRole } from '@can-nguoi/shared';

// Người đang gọi API, lấy từ access token và hồ sơ trong CSDL (không tin vai trò trong token).
export interface Viewer {
  userId: string;
  role: UserRole;
}

export interface ViewerRequest {
  headers: { authorization?: string };
  viewer?: Viewer;
}

export const CurrentViewer = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  return context.switchToHttp().getRequest<ViewerRequest>().viewer;
});
