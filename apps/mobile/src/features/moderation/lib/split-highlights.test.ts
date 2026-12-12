import { splitHighlights } from './split-highlights';

describe('splitHighlights', () => {
  it('tô sáng từ khóa, không phân biệt hoa thường', () => {
    const parts = splitHighlights('Cần đặt cọc 500k, Đặt Cọc ngay', ['đặt cọc']);
    expect(parts.filter((p) => p.isMatch).map((p) => p.text)).toEqual(['đặt cọc', 'Đặt Cọc']);
    expect(parts.map((p) => p.text).join('')).toBe('Cần đặt cọc 500k, Đặt Cọc ngay');
  });

  it('không có từ khóa thì trả nguyên đoạn', () => {
    expect(splitHighlights('Phụ quán', [])).toEqual([{ text: 'Phụ quán', isMatch: false }]);
  });

  it('văn bản rỗng trả mảng rỗng', () => {
    expect(splitHighlights('', ['x'])).toEqual([]);
  });
});
