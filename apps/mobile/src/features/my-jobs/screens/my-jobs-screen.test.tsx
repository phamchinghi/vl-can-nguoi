import { fireEvent, screen } from '@testing-library/react-native';
import {
  JobAction,
  JobStatus,
  MESSAGES,
  type EmployerJobList,
  type EmployerJobSummary,
} from '@can-nguoi/shared';
import { API_PATHS, QUERY_PARAMS } from '@/constants/api';
import { useNoticeStore } from '@/store/notice-store';
import { useSessionStore } from '@/store/session-store';
import { createFakeApi, renderWithProviders } from '@/testing/render-with-providers';
import { MyJobsScreen } from './my-jobs-screen';

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
}));

const JOB_ID = 'job-1';
const EXTEND_DAYS = 7;
const OWNER = {
  id: 'u1',
  displayName: 'Chủ quán',
  role: 'employer',
  areaId: null,
  isVerified: false,
};

function buildJob(overrides: Partial<EmployerJobSummary> = {}): EmployerJobSummary {
  return {
    id: JOB_ID,
    title: 'Phụ quán cà phê',
    status: JobStatus.Active,
    isUrgent: false,
    expiresAt: new Date(Date.now() + 5 * 86400000).toISOString(),
    viewCount: 12,
    contactClickCount: 3,
    hiddenReason: null,
    actions: [JobAction.Edit, JobAction.Fill, JobAction.Extend, JobAction.Repost, JobAction.Delete],
    ...overrides,
  };
}

function listFor(status: JobStatus, items: EmployerJobSummary[]): Record<string, unknown> {
  const counts = { active: 1, pending_review: 0, filled: 0, expired: 0, hidden: 0 };
  const list: EmployerJobList = { items, counts } as unknown as EmployerJobList;
  return { [`${API_PATHS.employerJobs}?${QUERY_PARAMS.status}=${status}`]: list };
}

beforeEach(() => {
  useSessionStore.setState({ user: OWNER as never });
  useNoticeStore.setState({ notice: null });
});

describe('MyJobsScreen (FN-06)', () => {
  it('shows each job with views and contact clicks', async () => {
    const api = createFakeApi(listFor(JobStatus.Active, [buildJob()]));
    await renderWithProviders(<MyJobsScreen />, api);
    expect(await screen.findByText('Phụ quán cà phê')).toBeTruthy();
    expect(screen.getByText('12 lượt xem')).toBeTruthy();
  });

  it('lists only the actions the server allows for the job', async () => {
    const job = buildJob({ actions: [JobAction.Repost, JobAction.Delete] });
    const api = createFakeApi(listFor(JobStatus.Active, [job]));
    await renderWithProviders(<MyJobsScreen />, api);
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.manage));
    expect(await screen.findByText(MESSAGES.myJobs.actions.repost)).toBeTruthy();
    expect(screen.queryByText(MESSAGES.myJobs.actions.extend)).toBeNull();
  });

  it('marks a job as filled after confirmation', async () => {
    const api = createFakeApi(listFor(JobStatus.Active, [buildJob()]));
    await renderWithProviders(<MyJobsScreen />, api);
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.manage));
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.actions.fill));
    await fireEvent.press(await screen.findByText(MESSAGES.common.confirm));
    expect(api.post).toHaveBeenCalledWith(
      API_PATHS.employerJobFill(JOB_ID),
      {},
      { authenticated: true },
    );
  });

  it('extends a job by the chosen number of days', async () => {
    const api = createFakeApi(listFor(JobStatus.Active, [buildJob()]));
    await renderWithProviders(<MyJobsScreen />, api);
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.manage));
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.actions.extend));
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.extendSubmit));
    expect(api.post).toHaveBeenCalledWith(
      API_PATHS.employerJobExtend(JOB_ID),
      { days: EXTEND_DAYS },
      { authenticated: true },
    );
  });

  it('deletes only after the confirmation sheet', async () => {
    const api = createFakeApi(listFor(JobStatus.Active, [buildJob()]));
    await renderWithProviders(<MyJobsScreen />, api);
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.manage));
    await fireEvent.press(await screen.findByText(MESSAGES.myJobs.actions.delete));
    expect(api.delete).not.toHaveBeenCalled();
    await fireEvent.press(await screen.findByText(MESSAGES.common.confirm));
    expect(api.delete).toHaveBeenCalledWith(API_PATHS.employerJob(JOB_ID), { authenticated: true });
  });

  it('shows the hidden reason and only delete for a hidden job (A4)', async () => {
    const hidden = buildJob({
      status: JobStatus.Hidden,
      hiddenReason: 'Nội dung sai',
      actions: [JobAction.Delete],
    });
    const api = createFakeApi(listFor(JobStatus.Active, [hidden]));
    await renderWithProviders(<MyJobsScreen />, api);
    expect(await screen.findByText(/Nội dung sai/)).toBeTruthy();
    expect(screen.queryByText(MESSAGES.myJobs.manage)).toBeNull();
  });
});
