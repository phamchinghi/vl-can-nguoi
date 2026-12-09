import type { JobShift } from '../constants/enums';
import { MESSAGES } from '../messages/vi';

const SHIFT_SEPARATOR = ', ';

export function formatShifts(shifts: readonly JobShift[]): string {
  return shifts.map((shift) => MESSAGES.labels.shift[shift]).join(SHIFT_SEPARATOR);
}
