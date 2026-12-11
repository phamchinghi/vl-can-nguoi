import { MESSAGES, type ChangeRoleInput, type ChangeRoleResult } from '@can-nguoi/shared';
import { getErrorMessage } from '@/lib/api/error-message';
import type { ApiClient } from '@/lib/api/api-client';
import { changeRole } from '../api/profile-api';

export interface RoleChangeDeps {
  api: ApiClient;
  syncUser: (user: ChangeRoleResult['user']) => Promise<void>;
  refresh: () => Promise<void>;
  show: (message: string) => void;
  onDone: () => void;
}

// Đổi vai trò rồi đồng bộ phiên và dữ liệu; lỗi (kể cả A3) hiện thành thông báo ngắn.
export async function submitRoleChange(
  deps: RoleChangeDeps,
  input: ChangeRoleInput,
): Promise<void> {
  try {
    const result = await changeRole(deps.api, input);
    await deps.syncUser(result.user);
    await deps.refresh();
    deps.show(MESSAGES.profile.roleChanged);
    deps.onDone();
  } catch (error) {
    deps.show(getErrorMessage(error));
  }
}
