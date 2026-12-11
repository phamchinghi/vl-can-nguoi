import { SetMetadata } from '@nestjs/common';
import type { UserRole } from '@can-nguoi/shared';

export const ROLES_METADATA_KEY = 'allowedRoles';

export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_METADATA_KEY, roles);
