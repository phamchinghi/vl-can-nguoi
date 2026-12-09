import {
  AuthStatus,
  ErrorCode,
  MESSAGES,
  UserRole,
  type AuthenticatedResult,
  type RegisterInput,
} from '@can-nguoi/shared';
import { ApiError } from '@/lib/api/api-error';
import { submitCode } from './submit-code';
import { submitPhone } from './submit-phone';
import { submitRegistration, toRegisterInput } from './submit-registration';

const AUTHENTICATED: AuthenticatedResult = {
  status: AuthStatus.Authenticated,
  tokens: { accessToken: 'a', refreshToken: 'r' },
  user: { id: 'u1', displayName: 'An', role: UserRole.Seeker, areaId: null, isVerified: false },
};

describe('submitPhone', () => {
  it('A1: số sai định dạng thì không gọi API', async () => {
    const requestOtp = jest.fn();
    const onError = jest.fn();
    await submitPhone({ phone: '123', requestOtp, onSent: jest.fn(), onError });
    expect(requestOtp).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(MESSAGES.errors[ErrorCode.PhoneInvalid]);
  });

  it('AC-02: gửi đi số đã chuẩn hóa', async () => {
    const requestOtp = jest.fn().mockResolvedValue({});
    const onSent = jest.fn();
    await submitPhone({ phone: '+84 912 345 678', requestOtp, onSent, onError: jest.fn() });
    expect(requestOtp).toHaveBeenCalledWith('0912345678');
    expect(onSent).toHaveBeenCalledWith('0912345678');
  });

  it('hiện thông báo của máy chủ khi gửi lỗi', async () => {
    const error = new ApiError(ErrorCode.OtpDailyLimitReached, 'Quá nhiều lần', { status: 429 });
    const onError = jest.fn();
    await submitPhone({
      phone: '0912345678',
      requestOtp: jest.fn().mockRejectedValue(error),
      onSent: jest.fn(),
      onError,
    });
    expect(onError).toHaveBeenLastCalledWith('Quá nhiều lần');
  });
});

describe('submitCode', () => {
  const base = { phone: '0912345678', code: '123456', onError: jest.fn() };

  it('người dùng cũ: đăng nhập luôn', async () => {
    const onAuthenticated = jest.fn().mockResolvedValue(undefined);
    const verifyOtp = jest.fn().mockResolvedValue(AUTHENTICATED);
    await submitCode({
      ...base,
      verifyOtp,
      onAuthenticated,
      onRegistrationRequired: jest.fn(),
      onLocked: jest.fn(),
    });
    expect(onAuthenticated).toHaveBeenCalledWith(AUTHENTICATED);
  });

  it('AC-04: số mới phải qua bước đăng ký', async () => {
    const onRegistrationRequired = jest.fn();
    const result = { status: AuthStatus.RegistrationRequired, registrationToken: 'tok' };
    await submitCode({
      ...base,
      verifyOtp: jest.fn().mockResolvedValue(result),
      onAuthenticated: jest.fn(),
      onRegistrationRequired,
      onLocked: jest.fn(),
    });
    expect(onRegistrationRequired).toHaveBeenCalledWith('tok');
  });

  it('A6: tài khoản bị khóa thì chuyển sang màn khóa, không báo lỗi dưới ô nhập', async () => {
    const locked = new ApiError(ErrorCode.AccountLocked, 'Bị khóa', { status: 403 });
    const onLocked = jest.fn();
    const onError = jest.fn();
    await submitCode({
      ...base,
      onError,
      verifyOtp: jest.fn().mockRejectedValue(locked),
      onAuthenticated: jest.fn(),
      onRegistrationRequired: jest.fn(),
      onLocked,
    });
    expect(onLocked).toHaveBeenCalledWith('Bị khóa');
    expect(onError).not.toHaveBeenCalledWith('Bị khóa');
  });
});

describe('submitRegistration', () => {
  const values = {
    displayName: 'Quán Gió',
    areaId: 'a1',
    isAgeConfirmed: true,
    isTermsAccepted: true,
  };

  it('A8: thiếu vai trò thì bắt đầu lại', async () => {
    const onSessionExpired = jest.fn();
    const input = toRegisterInput(values, { registrationToken: 'tok', role: null });
    await submitRegistration({
      input,
      register: jest.fn(),
      onAuthenticated: jest.fn(),
      onSessionExpired,
      onError: jest.fn(),
    });
    expect(onSessionExpired).toHaveBeenCalled();
  });

  it('token đăng ký hết hạn thì quay về nhập số điện thoại', async () => {
    const expired = new ApiError(ErrorCode.Unauthorized, 'Hết hạn', { status: 401 });
    const onSessionExpired = jest.fn();
    const input = toRegisterInput(values, {
      registrationToken: 'tok',
      role: UserRole.Employer,
    }) as RegisterInput;
    await submitRegistration({
      input,
      register: jest.fn().mockRejectedValue(expired),
      onAuthenticated: jest.fn(),
      onSessionExpired,
      onError: jest.fn(),
    });
    expect(onSessionExpired).toHaveBeenCalled();
  });
});
