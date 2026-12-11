import {
  MESSAGES,
  type ProfileView,
  type SessionUser,
  type UpdateProfileInput,
} from '@can-nguoi/shared';
import type { ApiClient } from '@/lib/api/api-client';
import { getErrorMessage } from '@/lib/api/error-message';
import { updateProfile } from '../api/profile-api';

export interface ProfileSaveDeps {
  api: ApiClient;
  user: SessionUser;
  cache: (profile: ProfileView) => void;
  syncUser: (user: SessionUser) => Promise<void>;
  show: (message: string) => void;
}

// Lưu hồ sơ, cập nhật bộ nhớ đệm và phiên (tên, khu vực), rồi báo "Đã lưu thay đổi".
export async function submitProfile(
  deps: ProfileSaveDeps,
  input: UpdateProfileInput,
): Promise<void> {
  try {
    const saved = await updateProfile(deps.api, input);
    deps.cache(saved);
    await deps.syncUser({ ...deps.user, displayName: saved.displayName, areaId: saved.areaId });
    deps.show(MESSAGES.profile.saved);
  } catch (error) {
    deps.show(getErrorMessage(error));
  }
}
