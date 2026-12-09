import { JobShift, MESSAGES, PayType, formatMessage, type JobListItem } from '@can-nguoi/shared';
import { toJobCard } from './to-job-card';

const NOW = new Date('2026-12-09T12:00:00.000Z');
const ITEM: JobListItem = {
  id: 'job-1',
  title: 'Phụ quán cà phê',
  employerName: 'Cà phê Gió Biển',
  isEmployerVerified: true,
  payType: PayType.Hourly,
  payFrom: 22000,
  payTo: 25000,
  shifts: [JobShift.Evening],
  areaName: 'Thị trấn Bình Đại',
  isUrgent: true,
  slots: 2,
  refreshedAt: '2026-12-09T10:00:00.000Z',
};

describe('toJobCard', () => {
  it('formats pay with dot separators and unit', () => {
    expect(toJobCard(ITEM, NOW).payText).toBe('22.000–25.000 đ/giờ');
  });

  it('builds shift, slots and posted texts from messages', () => {
    const card = toJobCard(ITEM, NOW);
    expect(card.shiftText).toBe(MESSAGES.labels.shift.evening);
    expect(card.slotsText).toBe(formatMessage(MESSAGES.job.slotsNeeded, { count: 2 }));
    expect(card.postedText).toBe(formatMessage(MESSAGES.time.hoursAgo, { count: 2 }));
  });

  it('keeps flags and names for the card badges', () => {
    const card = toJobCard(ITEM, NOW);
    expect(card).toMatchObject({ isUrgent: true, isVerified: true, shopName: 'Cà phê Gió Biển' });
  });
});
