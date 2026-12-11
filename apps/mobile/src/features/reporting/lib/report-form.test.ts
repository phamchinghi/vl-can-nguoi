import { ReportReason } from '@can-nguoi/shared';
import { toReportInput } from './report-form';

describe('toReportInput', () => {
  it('needs a reason', () => {
    expect(toReportInput({ reason: null, note: '' })).toBeNull();
  });

  it('A2: Khác needs a note', () => {
    expect(toReportInput({ reason: ReportReason.Other, note: ' ' })).toBeNull();
    expect(toReportInput({ reason: ReportReason.Other, note: 'Sai địa chỉ' })).not.toBeNull();
  });

  it('other reasons do not need a note', () => {
    expect(toReportInput({ reason: ReportReason.Scam, note: '' })).toEqual({
      reason: ReportReason.Scam,
      note: '',
    });
  });
});
