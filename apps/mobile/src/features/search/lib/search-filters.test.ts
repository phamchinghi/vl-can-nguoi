import { JobShift, PayType } from '@can-nguoi/shared';
import { narrowestCondition, removeCondition, toggleItem } from './conditions';
import { EMPTY_FILTERS, fromSearchParams, hasAnyFilter, toSearchParams } from './search-filters';

const FILTERS = {
  ...EMPTY_FILTERS,
  q: ' phu quan ',
  categoryIds: ['a', 'b'],
  shifts: [JobShift.Evening],
  payType: PayType.Daily,
  minPay: 200_000,
  urgentOnly: true,
};

describe('search filters', () => {
  it('chuyển điều kiện thành tham số và ngược lại', () => {
    const params = toSearchParams(FILTERS);
    expect(params).toEqual({
      q: 'phu quan',
      categoryIds: 'a,b',
      shifts: 'evening',
      payType: 'daily',
      minPay: '200000',
      urgentOnly: 'true',
    });
    expect(fromSearchParams(params)).toEqual({ ...FILTERS, q: 'phu quan' });
  });

  it('không có điều kiện thì không có tham số', () => {
    expect(toSearchParams(EMPTY_FILTERS)).toEqual({});
    expect(hasAnyFilter(EMPTY_FILTERS)).toBe(false);
  });

  it('bỏ qua mức lương không hợp lệ trong địa chỉ trang', () => {
    expect(fromSearchParams({ minPay: 'abc' }).minPay).toBeNull();
  });

  it('bỏ một điều kiện giữ nguyên phần còn lại', () => {
    const next = removeCondition(FILTERS, { kind: 'category', id: 'a' });
    expect(next.categoryIds).toEqual(['b']);
    expect(next.urgentOnly).toBe(true);
  });

  it('bỏ điều kiện lương xóa cả hình thức lẫn mức tối thiểu', () => {
    const next = removeCondition(FILTERS, { kind: 'pay' });
    expect(next.payType).toBeNull();
    expect(next.minPay).toBeNull();
  });

  it('A1: điều kiện hẹp nhất là Cần gấp, rồi lương, rồi ca', () => {
    expect(narrowestCondition(FILTERS)).toEqual({ kind: 'urgent' });
    const withoutUrgent = removeCondition(FILTERS, { kind: 'urgent' });
    expect(narrowestCondition(withoutUrgent)).toEqual({ kind: 'pay' });
    expect(narrowestCondition(EMPTY_FILTERS)).toBeNull();
  });

  it('toggleItem thêm rồi bỏ', () => {
    expect(toggleItem(['a'], 'b')).toEqual(['a', 'b']);
    expect(toggleItem(['a', 'b'], 'a')).toEqual(['b']);
  });
});
