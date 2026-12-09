import { UserRole } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';

const INTERNAL_PATH_START = '/';
const EXTERNAL_PATH_START = '//';

// Chỉ nhận đường dẫn nội bộ để return URL không bị lợi dụng chuyển người dùng ra ngoài.
export function isSafeReturnTo(returnTo: string | null): returnTo is string {
  return (
    !!returnTo &&
    returnTo.startsWith(INTERNAL_PATH_START) &&
    !returnTo.startsWith(EXTERNAL_PATH_START)
  );
}

interface PostLoginInput {
  role: UserRole;
  returnTo: string | null;
}

// BR-31: có return URL thì quay lại đó; không thì người tuyển tới tab Đăng tin, người tìm việc tới Trang chủ.
export function resolvePostLoginRoute({ role, returnTo }: PostLoginInput): string {
  if (isSafeReturnTo(returnTo)) return returnTo;
  return role === UserRole.Employer ? ROUTES.post : ROUTES.home;
}
