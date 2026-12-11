import { Alert } from 'react-native';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { ErrorCode, MESSAGES, type SavedJobItem } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import { useAuthFlowStore } from '@/features/auth';
import { ApiError } from '@/lib/api/api-error';
import { useSessionStore } from '@/store/session-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { SaveJobButton } from './components/save-job-button';
import { usePendingSave } from './hooks/use-pending-save';
import { SavedScreen } from './screens/saved-screen';
import { usePendingSaveStore } from './store/pending-save-store';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    back: jest.fn(),
    canGoBack: () => false,
  }),
  usePathname: () => '/jobs/job-1',
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
}));

// Mọi lệnh gọi Đã lưu phải mang token, nếu không máy chủ trả 401.
const AUTH = { authenticated: true };

const USER = {
  id: 'user-1',
  displayName: 'Người xem',
  role: 'seeker',
  areaId: null,
  isVerified: false,
} as const;

function savedItem(id: string, overrides: Partial<SavedJobItem> = {}): SavedJobItem {
  return {
    id,
    title: `Tin ${id}`,
    employerName: 'Quán Gió Biển',
    isEmployerVerified: false,
    payType: 'daily',
    payFrom: 200000,
    payTo: null,
    shifts: [],
    areaName: 'Bình Thới',
    isUrgent: false,
    slots: 1,
    refreshedAt: new Date().toISOString(),
    isRecruiting: true,
    ...overrides,
  };
}

function PendingRunner() {
  usePendingSave();
  return null;
}

describe('Lưu tin (FN-13)', () => {
  beforeEach(() => {
    mockPush.mockClear();
    useSessionStore.setState({ user: null });
    useAuthFlowStore.getState().reset();
    usePendingSaveStore.getState().clear();
  });

  it('A1: a guest pressing Save is sent to login and the job is remembered', async () => {
    await renderWithProviders(<SaveJobButton jobId="job-1" />);

    await fireEvent.press(screen.getByText(MESSAGES.saved.save));

    expect(mockPush).toHaveBeenCalledWith(ROUTES.login);
    expect(useAuthFlowStore.getState().returnTo).toBe('/jobs/job-1');
    expect(usePendingSaveStore.getState().jobId).toBe('job-1');
  });

  it('AC-01: after login the remembered job is saved automatically', async () => {
    const api = createFakeApi({ [API_PATHS.savedJobIds]: { ids: [] } });
    usePendingSaveStore.getState().set('job-1');
    await renderWithProviders(<PendingRunner />, api);

    await act(async () => useSessionStore.setState({ user: USER }));

    await waitFor(() =>
      expect(api.put).toHaveBeenCalledWith(API_PATHS.savedJob('job-1'), {}, AUTH),
    );
    expect(usePendingSaveStore.getState().jobId).toBeNull();
  });

  it('a logged-in user saves and unsaves from the detail button', async () => {
    useSessionStore.setState({ user: USER });
    const serverIds: string[] = [];
    const api = createFakeApi();
    (api.get as jest.Mock).mockImplementation(async () => ({ ids: [...serverIds] }));
    (api.put as jest.Mock).mockImplementation(async () => void serverIds.push('job-1'));
    (api.delete as jest.Mock).mockImplementation(async () => void serverIds.splice(0));
    await renderWithProviders(<SaveJobButton jobId="job-1" />, api);

    await fireEvent.press(screen.getByText(MESSAGES.saved.save));
    await waitFor(() =>
      expect(api.put).toHaveBeenCalledWith(API_PATHS.savedJob('job-1'), {}, AUTH),
    );
    expect(await screen.findByText(MESSAGES.saved.unsave)).toBeTruthy();

    await fireEvent.press(screen.getByText(MESSAGES.saved.unsave));
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith(API_PATHS.savedJob('job-1'), AUTH));
  });

  it('A2: shows the full-list message when the server refuses', async () => {
    useSessionStore.setState({ user: USER });
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const api = createFakeApi({ [API_PATHS.savedJobIds]: { ids: [] } });
    const message = MESSAGES.errors[ErrorCode.SavedJobsFull];
    (api.put as jest.Mock).mockRejectedValue(
      new ApiError(ErrorCode.SavedJobsFull, message, { status: 409 }),
    );
    await renderWithProviders(<SaveJobButton jobId="job-1" />, api);

    await fireEvent.press(screen.getByText(MESSAGES.saved.save));

    await waitFor(() => expect(alert).toHaveBeenCalledWith(message));
    expect(await screen.findByText(MESSAGES.saved.save)).toBeTruthy();
    alert.mockRestore();
  });

  it('the Saved tab invites a guest to log in', async () => {
    await renderWithProviders(<SavedScreen />);
    expect(screen.getByText(MESSAGES.saved.guestTitle)).toBeTruthy();
  });

  it('the Saved tab marks stopped jobs and can clear them', async () => {
    useSessionStore.setState({ user: USER });
    const api = createFakeApi({
      [API_PATHS.savedJobs]: {
        items: [savedItem('a'), savedItem('b', { isRecruiting: false })],
        total: 2,
      },
      [API_PATHS.savedJobIds]: { ids: ['a', 'b'] },
    });
    await renderWithProviders(<SavedScreen />, api);

    expect(await screen.findByText('Tin a')).toBeTruthy();
    expect(screen.getByText(MESSAGES.saved.stopped)).toBeTruthy();

    await fireEvent.press(screen.getByText(MESSAGES.saved.clearStopped));
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith(API_PATHS.savedJobsStopped, AUTH));
  });

  it('the Saved tab explains an empty list', async () => {
    useSessionStore.setState({ user: USER });
    const api = createFakeApi({
      [API_PATHS.savedJobs]: { items: [], total: 0 },
      [API_PATHS.savedJobIds]: { ids: [] },
    });
    await renderWithProviders(<SavedScreen />, api);
    expect(await screen.findByText(MESSAGES.saved.emptyTitle)).toBeTruthy();
  });
});
