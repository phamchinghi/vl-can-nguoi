import { JobShift, PayType } from '@can-nguoi/shared';
import { AreaFilter } from './area.filter';
import { CategoryFilter } from './category.filter';
import { PayFilter } from './pay.filter';
import { ShiftFilter } from './shift.filter';
import { UrgentFilter } from './urgent.filter';

describe('bộ lọc tìm kiếm (FN-09)', () => {
  it('không có điều kiện thì không lọc', async () => {
    const criteria = {};
    expect(await new CategoryFilter().toWhere(criteria)).toBeNull();
    expect(await new AreaFilter().toWhere(criteria)).toBeNull();
    expect(await new ShiftFilter().toWhere(criteria)).toBeNull();
    expect(await new PayFilter().toWhere(criteria)).toBeNull();
    expect(await new UrgentFilter().toWhere(criteria)).toBeNull();
  });

  it('AC-01: nhiều ngành là HOẶC, ca Tối lọc theo hasSome', async () => {
    const category = await new CategoryFilter().toWhere({ categoryIds: ['a', 'b'] });
    const shift = await new ShiftFilter().toWhere({ shifts: [JobShift.Evening] });
    expect(category).toEqual({ categoryId: { in: ['a', 'b'] } });
    expect(shift).toEqual({ shifts: { hasSome: [JobShift.Evening] } });
  });

  it('AC-02: lương theo ngày ≥ mức tối thiểu, ưu tiên Lương đến nếu có', async () => {
    const where = await new PayFilter().toWhere({ payType: PayType.Daily, minPay: 200_000 });
    expect(where).toEqual({
      payType: PayType.Daily,
      OR: [{ payTo: { gte: 200_000 } }, { payTo: null, payFrom: { gte: 200_000 } }],
    });
  });

  it('chỉ chọn hình thức lương thì lọc theo hình thức', async () => {
    expect(await new PayFilter().toWhere({ payType: PayType.Hourly })).toEqual({
      payType: PayType.Hourly,
    });
  });

  it('chỉ tin Cần gấp', async () => {
    expect(await new UrgentFilter().toWhere({ urgentOnly: true })).toEqual({ isUrgent: true });
    expect(await new UrgentFilter().toWhere({ urgentOnly: false })).toBeNull();
  });
});
