import { buildQueryString } from './query-string';

describe('buildQueryString', () => {
  it('ghép và mã hóa tham số', () => {
    expect(buildQueryString({ page: 1, q: 'phụ quán', ids: 'a,b' })).toBe(
      'page=1&q=ph%E1%BB%A5%20qu%C3%A1n&ids=a%2Cb',
    );
  });

  it('không có tham số thì trả chuỗi rỗng', () => {
    expect(buildQueryString({})).toBe('');
  });
});
