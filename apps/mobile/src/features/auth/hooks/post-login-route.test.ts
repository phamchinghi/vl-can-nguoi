import { UserRole } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import { isSafeReturnTo, resolvePostLoginRoute } from './post-login-route';

const JOB_ROUTE = '/jobs/123';

describe('resolvePostLoginRoute', () => {
  it('AC-01: có return URL thì quay lại đúng trang đó', () => {
    expect(resolvePostLoginRoute({ role: UserRole.Seeker, returnTo: JOB_ROUTE })).toBe(JOB_ROUTE);
  });

  it('không có return URL: người tuyển tới Đăng tin, người tìm việc tới Trang chủ', () => {
    expect(resolvePostLoginRoute({ role: UserRole.Employer, returnTo: null })).toBe(ROUTES.post);
    expect(resolvePostLoginRoute({ role: UserRole.Seeker, returnTo: null })).toBe(ROUTES.home);
  });

  it('bỏ qua return URL trỏ ra ngoài', () => {
    expect(isSafeReturnTo('https://evil.test')).toBe(false);
    expect(isSafeReturnTo('//evil.test')).toBe(false);
    expect(resolvePostLoginRoute({ role: UserRole.Seeker, returnTo: '//evil.test' })).toBe(
      ROUTES.home,
    );
  });
});
