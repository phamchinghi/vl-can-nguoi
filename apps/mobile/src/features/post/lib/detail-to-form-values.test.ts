import { PayType, type EmployerJobDetail } from '@can-nguoi/shared';
import { detailToFormValues, detailToRepostValues, startOffsetFrom } from './detail-to-form-values';

const NOW = new Date('2026-12-11T03:00:00.000Z');
const PAST_OFFSET = -2;
const FUTURE_OFFSET = 1;

function buildDetail(startDate: string): EmployerJobDetail {
  return {
    id: 'job-1',
    categoryId: 'cat-1',
    title: 'Phụ quán',
    description: null,
    shifts: [],
    workHours: null,
    slots: 2,
    areaId: 'area-1',
    addressDetail: null,
    payType: PayType.Daily,
    payFrom: 200000,
    payTo: null,
    payNote: null,
    isUrgent: false,
    startDate,
    contact: { phone: '0977000111', zaloPhone: null, facebookUrl: null },
  } as unknown as EmployerJobDetail;
}

describe('detail to form values (FN-06)', () => {
  it('computes a negative offset when the start date has passed', () => {
    expect(startOffsetFrom('2026-12-09', NOW)).toBe(PAST_OFFSET);
  });

  it('keeps contact and marks consent as given', () => {
    const values = detailToFormValues(buildDetail('2026-12-12'), NOW);
    expect(values.phone).toBe('0977000111');
    expect(values.isConsentGiven).toBe(true);
    expect(values.startOffset).toBe(FUTURE_OFFSET);
  });

  it('never reposts with a start date in the past', () => {
    const values = detailToRepostValues(buildDetail('2026-12-09'), NOW);
    expect(values.startOffset).toBe(0);
  });
});
