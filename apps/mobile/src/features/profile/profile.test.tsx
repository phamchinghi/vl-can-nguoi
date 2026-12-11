import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import {
  ActiveJobsAction,
  FieldErrorCode,
  MESSAGES,
  UserRole,
  formatMessage,
  type ProfileView,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { useSessionStore } from '@/store/session-store';
import { useToastStore } from '@/store/toast-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { MyProfileScreen } from './screens/my-profile-screen';

const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: mockReplace, back: jest.fn() }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
}));

const AUTH = { authenticated: true };
const FACEBOOK_OK = 'https://facebook.com/quan.gio.bien';
const AREAS = [{ id: 'area-1', name: 'Thị trấn Bình Đại' }];
const CATEGORIES = [{ id: 'cat-1', name: 'Phục vụ', icon: 'x' }];

const EMPLOYER: ProfileView = {
  phone: '0912345678',
  displayName: 'Quán Gió Biển',
  role: UserRole.Employer,
  areaId: 'area-1',
  zaloPhone: null,
  facebookUrl: null,
  interestCategoryIds: [],
  interestAreaIds: [],
  activeJobCount: 0,
};

function signIn(profile: ProfileView): void {
  const user = {
    id: 'user-1',
    displayName: profile.displayName,
    role: profile.role,
    areaId: profile.areaId,
    isVerified: false,
  };
  useSessionStore.setState({ user });
}

function fakeApi(profile: ProfileView) {
  return createFakeApi({
    [API_PATHS.profile]: profile,
    [API_PATHS.areas]: AREAS,
    [API_PATHS.categories]: CATEGORIES,
    [API_PATHS.role]: { user: { ...useSessionStore.getState().user, role: UserRole.Seeker } },
  });
}

async function openProfile(profile: ProfileView) {
  signIn(profile);
  const api = fakeApi(profile);
  await renderWithProviders(<MyProfileScreen />, api);
  await screen.findByText(profile.phone);
  return api;
}

beforeEach(() => {
  mockReplace.mockClear();
  useToastStore.getState().hide();
});

describe('Hồ sơ (FN-03)', () => {
  it('hiện số điện thoại và vai trò để xem, nút Lưu tắt khi chưa sửa gì', async () => {
    await openProfile(EMPLOYER);
    expect(screen.getByText(MESSAGES.profile.roleEmployerName)).toBeTruthy();
    expect(screen.getByRole('button', { name: MESSAGES.profile.save })).toBeDisabled();
  });

  it('AC-01: liên kết Facebook của trang khác báo lỗi dưới ô và không cho lưu', async () => {
    const api = await openProfile(EMPLOYER);
    const field = screen.getByLabelText(MESSAGES.profile.facebookLabel);
    await fireEvent.changeText(field, 'https://evil.com/x');
    expect(
      await screen.findByText(MESSAGES.fieldErrors[FieldErrorCode.JobFacebookInvalid]),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: MESSAGES.profile.save })).toBeDisabled();
    expect(api.put).not.toHaveBeenCalled();
  });

  it('lưu thay đổi gọi API có token và báo "Đã lưu thay đổi"', async () => {
    const api = await openProfile(EMPLOYER);
    await fireEvent.changeText(screen.getByLabelText(MESSAGES.profile.facebookLabel), FACEBOOK_OK);
    const save = screen.getByRole('button', { name: MESSAGES.profile.save });
    await waitFor(() => expect(save).toBeEnabled());
    await fireEvent.press(save);
    await waitFor(() => expect(useToastStore.getState().message).toBe(MESSAGES.profile.saved));
    expect(api.put).toHaveBeenCalledWith(
      API_PATHS.profile,
      expect.objectContaining({ facebookUrl: FACEBOOK_OK, areaId: 'area-1' }),
      AUTH,
    );
  });
});

describe('Đổi vai trò (FN-03)', () => {
  it('A2: còn tin đang tuyển thì hỏi Đóng tất cả hay Giữ tin; Giữ tin gửi action keep', async () => {
    const api = await openProfile({ ...EMPLOYER, activeJobCount: 2 });
    await fireEvent.press(screen.getByText(MESSAGES.profile.switchToSeeker));
    const body = formatMessage(MESSAGES.profile.activeJobsBody, { count: 2 });
    expect(await screen.findByText(body)).toBeTruthy();
    expect(screen.getByText(MESSAGES.profile.closeAllAndSwitch)).toBeTruthy();
    await fireEvent.press(screen.getByText(MESSAGES.profile.keepAndSwitch));
    await waitFor(() =>
      expect(api.post).toHaveBeenCalledWith(
        API_PATHS.role,
        { role: UserRole.Seeker, activeJobsAction: ActiveJobsAction.Keep },
        AUTH,
      ),
    );
  });

  it('không có tin đang tuyển thì chỉ cần xác nhận một lần', async () => {
    const api = await openProfile(EMPLOYER);
    await fireEvent.press(screen.getByText(MESSAGES.profile.switchToSeeker));
    await fireEvent.press(await screen.findByText(MESSAGES.common.confirm));
    await waitFor(() =>
      expect(api.post).toHaveBeenCalledWith(API_PATHS.role, { role: UserRole.Seeker }, AUTH),
    );
    await waitFor(() => expect(mockReplace).toHaveBeenCalled());
  });
});
