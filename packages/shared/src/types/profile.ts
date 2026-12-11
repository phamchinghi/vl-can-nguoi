import type { UserRole } from '../constants/enums';
import type { SessionUser } from './auth';

// Hồ sơ của chính người dùng. Số điện thoại chỉ để xem (FN-03).
export interface ProfileView {
  phone: string;
  displayName: string;
  role: UserRole;
  areaId: string | null;
  zaloPhone: string | null;
  facebookUrl: string | null;
  interestCategoryIds: string[];
  interestAreaIds: string[];
  // Dùng cho hộp xác nhận đổi vai trò (A2).
  activeJobCount: number;
}

export interface ChangeRoleResult {
  user: SessionUser;
}
