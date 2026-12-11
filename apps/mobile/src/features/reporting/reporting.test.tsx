import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { MESSAGES, ReportReason } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { useAuthFlowStore } from '@/features/auth';
import { useSessionStore } from '@/store/session-store';
import { useToastStore } from '@/store/toast-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { ReportJobButton } from './components/report-job-button';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn() }),
  usePathname: () => '/jobs/job-1',
}));

const JOB_ID = 'job-1';
const AUTH = { authenticated: true };
const USER = {
  id: 'user-1',
  displayName: 'Người xem',
  role: 'seeker',
  areaId: null,
  isVerified: false,
} as const;

function api(isReported: boolean) {
  return createFakeApi({
    [API_PATHS.jobReportMine(JOB_ID)]: { isReported },
    [API_PATHS.jobReports(JOB_ID)]: { isReported: true },
  });
}

beforeEach(() => {
  mockPush.mockClear();
  useToastStore.getState().hide();
  useSessionStore.setState({ user: USER });
});

describe('Báo cáo tin (FN-15)', () => {
  it('khách bấm Báo cáo thì đi đăng nhập và nhớ trang để quay lại', async () => {
    useSessionStore.setState({ user: null });
    await renderWithProviders(<ReportJobButton jobId={JOB_ID} />, api(false));
    await fireEvent.press(screen.getByText(MESSAGES.report.title));
    expect(mockPush).toHaveBeenCalled();
    expect(useAuthFlowStore.getState().returnTo).toBe('/jobs/job-1');
  });

  it('A1: đã báo cáo thì nút đổi thành "Đã báo cáo" và bị khóa', async () => {
    await renderWithProviders(<ReportJobButton jobId={JOB_ID} />, api(true));
    const button = await screen.findByRole('button', { name: MESSAGES.report.alreadySent });
    expect(button).toBeDisabled();
  });

  it('chọn lý do rồi gửi: gọi API có token, cảm ơn và đổi nút thành Đã báo cáo', async () => {
    const fake = api(false);
    await renderWithProviders(<ReportJobButton jobId={JOB_ID} />, fake);
    await fireEvent.press(await screen.findByText(MESSAGES.report.title));
    expect(screen.getByRole('button', { name: MESSAGES.report.send })).toBeDisabled();
    await fireEvent.press(screen.getByText(MESSAGES.labels.reportReason[ReportReason.Scam]));
    await fireEvent.press(screen.getByRole('button', { name: MESSAGES.report.send }));
    await waitFor(() => expect(useToastStore.getState().message).toBe(MESSAGES.report.thanks));
    expect(fake.post).toHaveBeenCalledWith(
      API_PATHS.jobReports(JOB_ID),
      { reason: ReportReason.Scam, note: '' },
      AUTH,
    );
    expect(await screen.findByRole('button', { name: MESSAGES.report.alreadySent })).toBeTruthy();
  });

  it('A2: chọn Khác thì phải có ghi chú mới gửi được', async () => {
    await renderWithProviders(<ReportJobButton jobId={JOB_ID} />, api(false));
    await fireEvent.press(await screen.findByText(MESSAGES.report.title));
    await fireEvent.press(screen.getByText(MESSAGES.labels.reportReason[ReportReason.Other]));
    const send = screen.getByRole('button', { name: MESSAGES.report.send });
    expect(send).toBeDisabled();
    await fireEvent.changeText(screen.getByLabelText(MESSAGES.report.noteLabel), 'Sai địa chỉ');
    await waitFor(() => expect(send).toBeEnabled());
  });
});
