import { computeRemainingSeconds } from './use-resend-countdown';

const SECOND = 1000;

describe('computeRemainingSeconds', () => {
  it('làm tròn lên và không âm', () => {
    expect(computeRemainingSeconds(60 * SECOND, 0)).toBe(60);
    expect(computeRemainingSeconds(60 * SECOND, 59_500)).toBe(1);
    expect(computeRemainingSeconds(60 * SECOND, 61 * SECOND)).toBe(0);
  });
});
