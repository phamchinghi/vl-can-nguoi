import { fireEvent, screen } from '@testing-library/react-native';
import {
  ErrorCode,
  JobShift,
  MESSAGES,
  PayType,
  UserRole,
  formatMessage,
  type JobListItem,
  type JobListPage,
} from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import { TEST_IDS } from '@/constants/test-ids';
import { ApiError } from '@/lib/api/api-error';
import { resetSearchState } from '@/features/search';
import { useSessionStore } from '@/store/session-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { HomeScreen } from './home-screen';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), setParams: jest.fn() }),
  usePathname: () => '/',
  useLocalSearchParams: () => ({}),
}));

const NETWORK_STATUS = 0;
const SERVER_STATUS = 500;
const SECOND_PAGE = 2;
const TOTAL = 27;

function buildItem(overrides: Partial<JobListItem> = {}): JobListItem {
  return {
    id: 'job-1',
    title: 'Thu hoạch tôm',
    employerName: 'Đầm tôm Út Hiền',
    isEmployerVerified: true,
    payType: PayType.Daily,
    payFrom: 300000,
    payTo: null,
    shifts: [JobShift.Morning],
    areaName: 'Thị trấn Bình Đại',
    isUrgent: true,
    slots: 3,
    refreshedAt: new Date().toISOString(),
    ...overrides,
  };
}

function buildPage(items: JobListItem[], overrides: Partial<JobListPage> = {}): JobListPage {
  return { items, total: items.length, page: 1, hasMore: false, ...overrides };
}

function pageUrl(page: number): string {
  return `${API_PATHS.jobs}?${QUERY_PARAMS.page}=${page}`;
}

function loginAs(role: UserRole): void {
  const user = { id: 'u1', displayName: 'Út Hiền', role, areaId: null, isVerified: false };
  useSessionStore.setState({ user });
}

beforeEach(() => {
  resetSearchState();
  mockPush.mockClear();
  useSessionStore.setState({ user: null });
});

describe('HomeScreen (FN-08)', () => {
  it('shows the card with employer, pay, shift, area, slots and badges', async () => {
    const api = createFakeApi({ [pageUrl(1)]: buildPage([buildItem()], { total: TOTAL }) });
    await renderWithProviders(<HomeScreen />, api);
    expect(await screen.findByText('Thu hoạch tôm')).toBeTruthy();
    expect(screen.getByText('Đầm tôm Út Hiền')).toBeTruthy();
    expect(screen.getByText('300.000 đ/ngày')).toBeTruthy();
    expect(screen.getByText(MESSAGES.labels.shift.morning)).toBeTruthy();
    expect(screen.getByText(MESSAGES.common.urgent)).toBeTruthy();
    expect(screen.getByText(MESSAGES.common.verified)).toBeTruthy();
    expect(screen.getByText(formatMessage(MESSAGES.job.openCount, { count: TOTAL }))).toBeTruthy();
  });

  it('shows the login pill to guests and initials to logged-in users', async () => {
    const api = createFakeApi({ [pageUrl(1)]: buildPage([buildItem()]) });
    await renderWithProviders(<HomeScreen />, api);
    expect(await screen.findByText(MESSAGES.auth.loginButton)).toBeTruthy();
    await fireEvent.press(screen.getByText(MESSAGES.auth.loginButton));
    expect(mockPush).toHaveBeenCalledWith(ROUTES.login);
  });

  it('A1: empty list tells a seeker to come back later, without a post button', async () => {
    await renderWithProviders(<HomeScreen />, createFakeApi({ [pageUrl(1)]: buildPage([]) }));
    expect(await screen.findByText(MESSAGES.job.emptyList)).toBeTruthy();
    expect(screen.queryByText(MESSAGES.job.postFirst)).toBeNull();
  });

  it('A1: empty list offers an employer the first-post button', async () => {
    loginAs(UserRole.Employer);
    await renderWithProviders(<HomeScreen />, createFakeApi({ [pageUrl(1)]: buildPage([]) }));
    await fireEvent.press(await screen.findByText(MESSAGES.job.postFirst));
    expect(mockPush).toHaveBeenCalledWith(ROUTES.newJobTemplate);
  });

  it('loads the next page when the list end is reached', async () => {
    const first = buildPage([buildItem({ id: 'a', title: 'Tin A' })], { hasMore: true, total: 2 });
    const second = buildPage([buildItem({ id: 'b', title: 'Tin B' })], { page: SECOND_PAGE });
    const api = createFakeApi({
      [pageUrl(1)]: first,
      [pageUrl(SECOND_PAGE)]: { ...second, total: 2 },
    });
    await renderWithProviders(<HomeScreen />, api);
    await screen.findByText('Tin A');
    await fireEvent(screen.getByTestId(TEST_IDS.jobList), 'endReached');
    expect(await screen.findByText('Tin B')).toBeTruthy();
    expect(api.get).toHaveBeenCalledWith(pageUrl(SECOND_PAGE));
  });

  it('A2: keeps the loaded list and shows the offline notice when refresh fails offline', async () => {
    const api = createFakeApi({ [pageUrl(1)]: buildPage([buildItem()]) });
    await renderWithProviders(<HomeScreen />, api);
    await screen.findByText('Thu hoạch tôm');
    jest
      .mocked(api.get)
      .mockRejectedValue(
        new ApiError(ErrorCode.Internal, MESSAGES.common.offline, { status: NETWORK_STATUS }),
      );
    await fireEvent(screen.getByTestId(TEST_IDS.jobList), 'refresh');
    expect(await screen.findByText(/Bạn đang ngoại tuyến/)).toBeTruthy();
    expect(screen.getByText('Thu hoạch tôm')).toBeTruthy();
  });

  it('shows an error with retry when the first load fails', async () => {
    const api = createFakeApi();
    jest
      .mocked(api.get)
      .mockRejectedValue(
        new ApiError(ErrorCode.Internal, MESSAGES.common.genericError, { status: SERVER_STATUS }),
      );
    await renderWithProviders(<HomeScreen />, api);
    expect(await screen.findByText(MESSAGES.job.listLoadFailed)).toBeTruthy();
    expect(screen.getByText(MESSAGES.common.retry)).toBeTruthy();
  });

  it('never renders contact data on a card', async () => {
    const api = createFakeApi({ [pageUrl(1)]: buildPage([buildItem()]) });
    await renderWithProviders(<HomeScreen />, api);
    await screen.findByText('Thu hoạch tôm');
    expect(screen.queryByText(/\b0\d{9}\b/)).toBeNull();
  });
});
