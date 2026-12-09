import type { SessionUser } from '@can-nguoi/shared';
import type { AccountRecord } from '../account.types';

export function toSessionUser(account: AccountRecord): SessionUser {
  return {
    id: account.id,
    displayName: account.displayName,
    role: account.role,
    areaId: account.areaId,
    isVerified: account.isVerified,
  };
}
