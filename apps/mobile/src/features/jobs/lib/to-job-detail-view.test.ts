import { JobShift, MESSAGES, PayType, formatMessage, type JobDetail } from '@can-nguoi/shared';
import { toJobDetailView } from './to-job-detail-view';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const JOB: JobDetail = {
  id: 'job-1',
  title: 'Thu hoạch tôm',
  description: 'Kéo lưới, lựa tôm',
  employerName: 'Đầm tôm Út Hiền',
  isEmployerVerified: true,
  payType: PayType.Daily,
  payFrom: 200000,
  payTo: 250000,
  payNote: 'Bao cơm trưa',
  shifts: [JobShift.Morning],
  workHours: '5:00–11:00',
  startDate: '2026-12-10T00:00:00.000Z',
  slots: 3,
  areaName: 'Thị trấn Bình Đại',
  addressDetail: 'Ấp 3',
  isUrgent: true,
  isRecruiting: true,
  refreshedAt: '2026-12-09T01:00:00.000Z',
  expiresAt: '2026-12-12T03:00:00.000Z',
};

describe('toJobDetailView', () => {
  it('formats pay, note and expiry', () => {
    const view = toJobDetailView(JOB, NOW);
    expect(view.payText).toBe('200.000–250.000 đ/ngày');
    expect(view.payNote).toBe('Bao cơm trưa');
    expect(view.expiryText).toBe(formatMessage(MESSAGES.job.expiresInDays, { count: 3 }));
  });

  it('builds the four facts with shift hours, date, slots and address', () => {
    const values = toJobDetailView(JOB, NOW).facts.map((fact) => fact.value);
    expect(values).toEqual([
      `${MESSAGES.labels.shift.morning}, 5:00–11:00`,
      '10/12/2026',
      formatMessage(MESSAGES.job.slotsPeople, { count: 3 }),
      'Thị trấn Bình Đại, Ấp 3',
    ]);
  });

  it('hides the expiry text when the job is no longer recruiting', () => {
    expect(toJobDetailView({ ...JOB, isRecruiting: false }, NOW).expiryText).toBeNull();
  });
});
