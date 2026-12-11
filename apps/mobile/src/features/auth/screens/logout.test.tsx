import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import { useSessionStore } from '@/store/session-store';
import {
  createFakeApi,
  createFakeStorage,
  renderWithProviders,
} from '@/testing/render-with-providers';
import { AccountScreen } from './account-screen';

const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: mockReplace }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
}));

const USER = {
  id: 'user-1',
  displayName: 'Chị Lan',
  role: 'seeker',
  areaId: null,
  isVerified: false,
} as const;

beforeEach(() => {
  mockReplace.mockClear();
  useSessionStore.setState({ user: USER });
});

describe('Đăng xuất (FN-02)', () => {
  it('A1: bấm Hủy thì giữ nguyên phiên', async () => {
    const sessionStorage = createFakeStorage();
    await renderWithProviders(<AccountScreen />, createFakeApi(), { sessionStorage });
    await fireEvent.press(screen.getByText(MESSAGES.auth.logout));
    expect(await screen.findByText(MESSAGES.auth.logoutConfirmTitle)).toBeTruthy();
    await fireEvent.press(screen.getByText(MESSAGES.common.cancel));
    expect(sessionStorage.clear).not.toHaveBeenCalled();
    expect(useSessionStore.getState().user).toEqual(USER);
  });

  it('xác nhận thì xóa phiên, thành khách và về Trang chủ', async () => {
    const sessionStorage = createFakeStorage();
    await renderWithProviders(<AccountScreen />, createFakeApi(), { sessionStorage });
    await fireEvent.press(screen.getByText(MESSAGES.auth.logout));
    const buttons = await screen.findAllByText(MESSAGES.auth.logout);
    await fireEvent.press(buttons[buttons.length - 1]!);
    await waitFor(() => expect(sessionStorage.clear).toHaveBeenCalled());
    expect(useSessionStore.getState().user).toBeNull();
    expect(mockReplace).toHaveBeenCalledWith(ROUTES.home);
  });
});
