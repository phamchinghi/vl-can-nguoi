import { toInitials } from './initials';

describe('toInitials', () => {
  it('takes the first letter of two words', () => {
    expect(toInitials('Út Hiền')).toBe('ÚH');
  });

  it('takes the last two words of a long name', () => {
    expect(toInitials('Nguyễn Văn An')).toBe('VA');
  });

  it('handles a single word and extra spaces', () => {
    expect(toInitials('  quán ')).toBe('Q');
  });
});
