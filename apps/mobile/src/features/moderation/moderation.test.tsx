import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import {
  JobStatus,
  MESSAGES,
  ModerationDecision,
  ModerationGroup,
  ModerationReason,
  formatMessage,
  type ModerationDetail,
  type ModerationQueue,
} from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import { useToastStore } from '@/store/toast-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { ModerationQueueScreen } from './screens/moderation-queue-screen';
import { ReviewScreen } from './screens/review-screen';

const mockPush = jest.fn();
const mockBack = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, back: mockBack, replace: jest.fn() }),
  useLocalSearchParams: () => ({ id: 'job-1' }),
}));

const AUTH = { authenticated: true };
const LATE_HOURS = 26;

const QUEUE: ModerationQueue = {
  total: 2,
  counts: {
    [ModerationGroup.Scam]: 1,
    [ModerationGroup.AutoHidden]: 0,
    [ModerationGroup.Keyword]: 1,
    [ModerationGroup.Other]: 0,
  },
  items: [
    {
      jobId: 'job-1',
      title: 'Tuyển bán hàng online',
      ownerName: 'Shop Ánh Dương',
      group: ModerationGroup.Scam,
      reportCount: 2,
      ownerViolations: 2,
      waitingHours: LATE_HOURS,
      isLate: true,
      keyword: null,
    },
    {
      jobId: 'job-2',
      title: 'Giữ trẻ ở lại nhà chủ',
      ownerName: 'Chị Thảo',
      group: ModerationGroup.Keyword,
      reportCount: 0,
      ownerViolations: 0,
      waitingHours: 1,
      isLate: false,
      keyword: 'đặt cọc',
    },
  ],
};

const DETAIL: ModerationDetail = {
  jobId: 'job-1',
  title: 'Giữ trẻ ở lại nhà chủ',
  description: 'Cần đặt cọc 500k để giữ chỗ',
  payNote: null,
  status: JobStatus.PendingReview,
  group: ModerationGroup.Keyword,
  matchedKeywords: ['đặt cọc'],
  reports: [],
  owner: { name: 'Chị Thảo', phone: '0938222111', violations: 0 },
  suggestLockOwner: false,
  decisions: [ModerationDecision.Approve, ModerationDecision.Hide, ModerationDecision.Delete],
};

beforeEach(() => {
  mockPush.mockClear();
  mockBack.mockClear();
  useToastStore.getState().hide();
});

describe('Hàng chờ kiểm duyệt (FN-16)', () => {
  it('hiện các mục theo thứ tự máy chủ trả, kèm nhóm, từ khóa và thời gian chờ', async () => {
    const api = createFakeApi({ [API_PATHS.moderationQueue]: QUEUE });
    await renderWithProviders(<ModerationQueueScreen />, api);
    expect(await screen.findByText(QUEUE.items[0]?.title ?? '')).toBeTruthy();
    const keywordTag = formatMessage(MESSAGES.moderation.keywordTag, { keyword: 'đặt cọc' });
    expect(screen.getByText(keywordTag)).toBeTruthy();
    const late = formatMessage(MESSAGES.moderation.waitingHours, { count: LATE_HOURS });
    expect(screen.getByText(late)).toBeTruthy();
  });

  it('bấm một mục thì mở màn xem xét', async () => {
    const api = createFakeApi({ [API_PATHS.moderationQueue]: QUEUE });
    await renderWithProviders(<ModerationQueueScreen />, api);
    await fireEvent.press(await screen.findByText(QUEUE.items[1]?.title ?? ''));
    expect(mockPush).toHaveBeenCalledWith('/review/job-2');
  });

  it('lọc theo nhóm chỉ giữ mục của nhóm đó', async () => {
    const api = createFakeApi({ [API_PATHS.moderationQueue]: QUEUE });
    await renderWithProviders(<ModerationQueueScreen />, api);
    await screen.findByText(QUEUE.items[0]?.title ?? '');
    const name = MESSAGES.moderation.group[ModerationGroup.Keyword];
    await fireEvent.press(
      screen.getByText(formatMessage(MESSAGES.moderation.chipLabel, { name, count: 1 })),
    );
    expect(screen.queryByText(QUEUE.items[0]?.title ?? '')).toBeNull();
    expect(screen.getByText(QUEUE.items[1]?.title ?? '')).toBeTruthy();
  });
});

describe('Xem xét tin (FN-16)', () => {
  const paths = {
    [API_PATHS.moderationItem('job-1')]: DETAIL,
    [API_PATHS.moderationAction('job-1')]: { jobId: 'job-1', status: JobStatus.Active },
  };

  it('AC-02: Ẩn và Xóa bị khóa tới khi chọn lý do', async () => {
    await renderWithProviders(<ReviewScreen />, createFakeApi(paths));
    const hide = await screen.findByRole('button', { name: MESSAGES.moderation.decision.hide });
    expect(hide).toBeDisabled();
    await fireEvent.press(
      screen.getByText(MESSAGES.moderation.reason[ModerationReason.FeeRequired]),
    );
    await waitFor(() => expect(hide).toBeEnabled());
  });

  it('AC-01: Duyệt gửi quyết định, báo đã xử lý và quay lại hàng chờ', async () => {
    const api = createFakeApi(paths);
    await renderWithProviders(<ReviewScreen />, api);
    await fireEvent.press(
      await screen.findByRole('button', { name: MESSAGES.moderation.decision.approve }),
    );
    await waitFor(() => expect(mockBack).toHaveBeenCalled());
    expect(api.post).toHaveBeenCalledWith(
      API_PATHS.moderationAction('job-1'),
      { decision: ModerationDecision.Approve },
      AUTH,
    );
    expect(useToastStore.getState().message).toBe(MESSAGES.moderation.done);
  });
});
