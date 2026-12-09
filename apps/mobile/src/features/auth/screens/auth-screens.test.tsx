import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { API_PATHS } from '@/constants/api';
import { ErrorCode, MESSAGES } from '@can-nguoi/shared';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { PhoneScreen } from './phone-screen';
import { ProfileScreen } from './profile-screen';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush, replace: jest.fn() }) }));

const TERMS_TEXT = [
  MESSAGES.auth.termsPrefix,
  MESSAGES.auth.termsLink,
  MESSAGES.auth.termsJoin,
  MESSAGES.auth.privacyLink,
].join(' ');
const AREAS = [{ id: 'area-1', name: 'Thị trấn Bình Đại' }];

beforeEach(() => {
  mockPush.mockClear();
  useAuthFlowStore.getState().reset();
});

describe('PhoneScreen', () => {
  it('A1: số sai định dạng hiện lỗi dưới ô nhập và không gọi API', async () => {
    const api = createFakeApi();
    await renderWithProviders(<PhoneScreen />, api);
    await fireEvent.changeText(screen.getByLabelText(MESSAGES.auth.phoneLabel), '123');
    await fireEvent.press(screen.getByText(MESSAGES.auth.sendCode));
    expect(await screen.findByText(MESSAGES.errors[ErrorCode.PhoneInvalid])).toBeTruthy();
    expect(api.post).not.toHaveBeenCalled();
  });

  it('AC-02: nhập +84 912 345 678 thì gửi 0912345678 rồi sang màn nhập OTP', async () => {
    const api = createFakeApi({ [API_PATHS.requestOtp]: { resendAfterSeconds: 60 } });
    await renderWithProviders(<PhoneScreen />, api);
    await fireEvent.changeText(screen.getByLabelText(MESSAGES.auth.phoneLabel), '+84 912 345 678');
    await fireEvent.press(screen.getByText(MESSAGES.auth.sendCode));
    expect(api.post).toHaveBeenCalledWith(API_PATHS.requestOtp, { phone: '0912345678' });
    expect(useAuthFlowStore.getState().phone).toBe('0912345678');
    expect(mockPush).toHaveBeenCalled();
  });
});

describe('ProfileScreen', () => {
  it('A7: nút Hoàn tất chỉ bật khi đủ tên, khu vực và hai ô xác nhận', async () => {
    await renderWithProviders(<ProfileScreen />, createFakeApi({ [API_PATHS.areas]: AREAS }));
    expect(screen.getByRole('button', { name: MESSAGES.auth.finish })).toBeDisabled();
    await fireEvent.changeText(
      screen.getByLabelText(MESSAGES.auth.nameLabelSeeker),
      'Nguyễn Văn An',
    );
    await fireEvent.press(screen.getByText(MESSAGES.auth.ageConfirm));
    await fireEvent.press(screen.getByText(TERMS_TEXT));
    await fireEvent.press(await screen.findByLabelText(MESSAGES.auth.areaLabel));
    await fireEvent.press(await screen.findByText(AREAS[0]!.name));
    await waitFor(() =>
      expect(screen.getByRole('button', { name: MESSAGES.auth.finish })).toBeEnabled(),
    );
  });
});
