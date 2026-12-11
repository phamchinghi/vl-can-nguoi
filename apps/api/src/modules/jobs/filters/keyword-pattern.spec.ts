import { toContainsPattern } from './keyword-pattern';

describe('toContainsPattern', () => {
  it('bọc từ khóa bằng %', () => {
    expect(toContainsPattern('phu quan')).toBe('%phu quan%');
  });

  it('thoát %, _ và \\', () => {
    expect(toContainsPattern('50%_a\\')).toBe('%50\\%\\_a\\\\%');
  });
});
