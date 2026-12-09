import { JobShift } from '../constants/enums';
import { MESSAGES } from '../messages/vi';
import { formatShifts } from './format-shifts';

describe('formatShifts', () => {
  it('joins shift labels in order', () => {
    const text = formatShifts([JobShift.Morning, JobShift.Evening]);
    expect(text).toBe(`${MESSAGES.labels.shift.morning}, ${MESSAGES.labels.shift.evening}`);
  });

  it('returns empty text for no shifts', () => {
    expect(formatShifts([])).toBe('');
  });
});
