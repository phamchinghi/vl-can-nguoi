import { Linking } from 'react-native';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { ContactChannel, ErrorCode, MESSAGES, formatMessage } from '@can-nguoi/shared';
import { API_PATHS, ZALO_BASE_URL } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import { TEST_IDS } from '@/constants/test-ids';
import { useAuthFlowStore } from '@/features/auth';
import { ApiError } from '@/lib/api/api-error';
import { useSessionStore } from '@/store/session-store';
import {
  createFakeApi,
  createFakeStorage,
  renderWithProviders,
} from '@/testing/render-with-providers';
import { ContactBlock } from './contact-block';

const JOB_ID = 'job-1';
const PHONE = '0912345678';
const FACEBOOK = 'https://facebook.com/dam.tom';
const TOO_MANY_STATUS = 429;
const FORBIDDEN_STATUS = 403;
const CONTACT = { phone: PHONE, zaloPhone: PHONE, facebookUrl: FACEBOOK };
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
}));

const USER = {
  id: 'user-1',
  displayName: 'Người xem',
  role: 'seeker',
  areaId: null,
  isVerified: false,
} as const;

function apiReturning(contact: unknown) {
  return createFakeApi({ [API_PATHS.jobContact(JOB_ID)]: contact });
}

function apiFailing(error: ApiError) {
  const api = createFakeApi();
  (api.get as jest.Mock).mockRejectedValue(error);
  return api;
}

describe('ContactBlock (FN-11)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthFlowStore.getState().reset();
    useSessionStore.getState().setUser(null);
  });

  it('shows a guest only the masked number and a login button, and asks the API for nothing', async () => {
    const api = apiReturning(CONTACT);
    await renderWithProviders(<ContactBlock jobId={JOB_ID} />, api);
    expect(screen.getByText(MESSAGES.contact.maskedPhone)).toBeTruthy();
    expect(screen.queryByText(/0912/)).toBeNull();
    expect(api.get).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText(MESSAGES.contact.loginToView));
    expect(useAuthFlowStore.getState().returnTo).toBe(ROUTES.jobDetail(JOB_ID));
    expect(mockPush).toHaveBeenCalledWith(ROUTES.login);
  });

  it('shows the number and three buttons once logged in, and tracks a Zalo tap', async () => {
    useSessionStore.getState().setUser(USER);
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    const api = apiReturning(CONTACT);
    await renderWithProviders(<ContactBlock jobId={JOB_ID} />, api);
    expect(await screen.findByTestId(TEST_IDS.contactPhone)).toHaveTextContent('0912 345 678');
    expect(screen.getByText(MESSAGES.contact.call)).toBeTruthy();
    expect(screen.getByText(MESSAGES.contact.messageFacebook)).toBeTruthy();
    await fireEvent.press(screen.getByText(MESSAGES.contact.messageZalo));
    expect(open).toHaveBeenCalledWith(`${ZALO_BASE_URL}${PHONE}`);
    expect(api.post).toHaveBeenCalledWith(
      API_PATHS.jobContactClicks(JOB_ID),
      { channel: ContactChannel.Zalo },
      { authenticated: true },
    );
  });

  it('A4: hides the buttons of channels the employer did not provide', async () => {
    useSessionStore.getState().setUser(USER);
    const api = apiReturning({ phone: PHONE, zaloPhone: null, facebookUrl: null });
    await renderWithProviders(<ContactBlock jobId={JOB_ID} />, api);
    await screen.findByTestId(TEST_IDS.contactPhone);
    expect(screen.queryByText(MESSAGES.contact.messageZalo)).toBeNull();
    expect(screen.queryByText(MESSAGES.contact.messageFacebook)).toBeNull();
  });

  it('A1: shows the daily-limit message and no number', async () => {
    useSessionStore.getState().setUser(USER);
    const message = MESSAGES.errors[ErrorCode.ContactDailyLimitReached];
    const error = new ApiError(ErrorCode.ContactDailyLimitReached, message, {
      status: TOO_MANY_STATUS,
    });
    await renderWithProviders(<ContactBlock jobId={JOB_ID} />, apiFailing(error));
    expect(await screen.findByText(message)).toBeTruthy();
    expect(screen.queryByTestId(TEST_IDS.contactPhone)).toBeNull();
  });

  it('A2: a locked account is signed out and sent to the locked screen', async () => {
    useSessionStore.getState().setUser(USER);
    const storage = createFakeStorage();
    const message = formatMessage(MESSAGES.errors[ErrorCode.AccountLocked], { reason: 'Spam' });
    const error = new ApiError(ErrorCode.AccountLocked, message, { status: FORBIDDEN_STATUS });
    await renderWithProviders(<ContactBlock jobId={JOB_ID} />, apiFailing(error), {
      sessionStorage: storage,
    });
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(ROUTES.locked));
    expect(storage.clear).toHaveBeenCalled();
    await act(async () => undefined);
    expect(useSessionStore.getState().user).toBeNull();
    expect(useAuthFlowStore.getState().lockReason).toBe(message);
  });
});
