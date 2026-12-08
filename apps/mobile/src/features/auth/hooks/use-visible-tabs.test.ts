import { UserRole } from '@can-nguoi/shared';
import { TabName } from '@/constants/tabs';
import { getVisibleTabs } from './use-visible-tabs';

describe('getVisibleTabs', () => {
  it('chỉ người tuyển thấy tab Đăng tin', () => {
    expect(getVisibleTabs(UserRole.Employer)).toContain(TabName.Post);
    expect(getVisibleTabs(UserRole.Seeker)).not.toContain(TabName.Post);
  });

  it('khách chưa đăng nhập xem như người tìm việc', () => {
    expect(getVisibleTabs(null)).toEqual(getVisibleTabs(UserRole.Seeker));
  });
});
