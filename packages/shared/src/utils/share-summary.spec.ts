import { JobShift, PayType } from '../constants/enums';
import { buildShareMessage, buildShareSummary } from './share-summary';

describe('share summary', () => {
  it('lists pay, shifts and area', () => {
    const summary = buildShareSummary({
      payType: PayType.Daily,
      payFrom: 200000,
      payTo: null,
      shifts: [JobShift.Morning, JobShift.Evening],
      areaName: 'Bình Thới',
    });
    expect(summary).toBe('Lương 200.000 đ/ngày · Ca Sáng, Tối · Khu vực Bình Thới');
  });

  it('joins title, summary and link on separate lines', () => {
    expect(buildShareMessage('Tiêu đề', 'Tóm tắt', 'https://x.vn/viec/1')).toBe(
      'Tiêu đề\nTóm tắt\nhttps://x.vn/viec/1',
    );
  });
});
