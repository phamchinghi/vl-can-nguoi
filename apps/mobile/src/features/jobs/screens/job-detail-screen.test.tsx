import { fireEvent, screen } from '@testing-library/react-native';
import {
  ErrorCode,
  JobShift,
  MESSAGES,
  PayType,
  type JobDetail,
  type JobDetailResponse,
  type JobListItem,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import { ApiError } from '@/lib/api/api-error';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { JobDetailScreen } from './job-detail-screen';

const JOB_ID = 'job-1';
const NOT_FOUND_STATUS = 404;
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    back: jest.fn(),
    canGoBack: () => false,
  }),
  usePathname: () => '/',
  useLocalSearchParams: () => ({ id: 'job-1' }),
}));

const JOB: JobDetail = {
  id: JOB_ID,
  title: 'Thu hoạch tôm',
  description: 'Kéo lưới, lựa tôm',
  employerName: 'Đầm tôm Út Hiền',
  isEmployerVerified: true,
  payType: PayType.Daily,
  payFrom: 300000,
  payTo: null,
  payNote: 'Bao cơm trưa',
  shifts: [JobShift.Morning],
  workHours: null,
  startDate: '2026-12-10T00:00:00.000Z',
  slots: 3,
  areaName: 'Thị trấn Bình Đại',
  addressDetail: null,
  isUrgent: true,
  isRecruiting: true,
  refreshedAt: new Date().toISOString(),
  expiresAt: null,
};
const SIMILAR: JobListItem = {
  id: 'job-2',
  title: 'Phụ quán cà phê',
  employerName: 'Cà phê Gió Biển',
  isEmployerVerified: false,
  payType: PayType.Hourly,
  payFrom: 22000,
  payTo: null,
  shifts: [JobShift.Evening],
  areaName: 'Thị trấn Bình Đại',
  isUrgent: false,
  slots: 1,
  refreshedAt: new Date().toISOString(),
};

function response(job: Partial<JobDetail> = {}): JobDetailResponse {
  return { job: { ...JOB, ...job }, similar: [SIMILAR] };
}

beforeEach(() => {
  mockPush.mockClear();
  mockReplace.mockClear();
});

describe('JobDetailScreen (FN-10)', () => {
  it('shows pay, facts, description and similar jobs', async () => {
    const api = createFakeApi({ [API_PATHS.jobDetail(JOB_ID)]: response() });
    await renderWithProviders(<JobDetailScreen />, api);
    expect(await screen.findByText('Thu hoạch tôm')).toBeTruthy();
    expect(screen.getByText('300.000 đ/ngày')).toBeTruthy();
    expect(screen.getByText('Bao cơm trưa')).toBeTruthy();
    expect(screen.getByText('Kéo lưới, lựa tôm')).toBeTruthy();
    expect(screen.getByText(MESSAGES.job.similarJobs)).toBeTruthy();
  });

  it('AC-02: an active job always shows the safety notice and no stopped banner', async () => {
    const api = createFakeApi({ [API_PATHS.jobDetail(JOB_ID)]: response() });
    await renderWithProviders(<JobDetailScreen />, api);
    expect(await screen.findByText(MESSAGES.job.safetyNotice)).toBeTruthy();
    expect(screen.queryByText(MESSAGES.job.stoppedNotice)).toBeNull();
  });

  it('A1: a stopped job shows the stopped banner and no safety notice', async () => {
    const api = createFakeApi({ [API_PATHS.jobDetail(JOB_ID)]: response({ isRecruiting: false }) });
    await renderWithProviders(<JobDetailScreen />, api);
    expect(await screen.findByText(MESSAGES.job.stoppedNotice)).toBeTruthy();
    expect(screen.queryByText(MESSAGES.job.safetyNotice)).toBeNull();
  });

  it('opens a similar job when its card is pressed', async () => {
    const api = createFakeApi({ [API_PATHS.jobDetail(JOB_ID)]: response() });
    await renderWithProviders(<JobDetailScreen />, api);
    await fireEvent.press(await screen.findByText('Phụ quán cà phê'));
    expect(mockPush).toHaveBeenCalledWith(ROUTES.jobDetail('job-2'));
  });

  it('A2: a missing job shows the removed message and a home button', async () => {
    const api = createFakeApi();
    const error = new ApiError(ErrorCode.JobNotFound, MESSAGES.job.removedTitle, {
      status: NOT_FOUND_STATUS,
    });
    jest.mocked(api.get).mockRejectedValue(error);
    await renderWithProviders(<JobDetailScreen />, api);
    await fireEvent.press(await screen.findByText(MESSAGES.job.goHome));
    expect(mockReplace).toHaveBeenCalledWith(ROUTES.home);
  });

  it('never renders contact data', async () => {
    const api = createFakeApi({ [API_PATHS.jobDetail(JOB_ID)]: response() });
    await renderWithProviders(<JobDetailScreen />, api);
    await screen.findByText('Thu hoạch tôm');
    expect(screen.queryByText(/\b0\d{9}\b/)).toBeNull();
  });
});
