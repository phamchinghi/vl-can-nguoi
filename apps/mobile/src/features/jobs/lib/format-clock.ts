const PAD_WIDTH = 2;
const CLOCK_SEPARATOR = ':';

function pad(value: number): string {
  return String(value).padStart(PAD_WIDTH, '0');
}

// 9:12 → "09:12" (giờ máy), dùng cho "đã tải lúc …" khi ngoại tuyến.
export function formatClock(date: Date): string {
  return `${pad(date.getHours())}${CLOCK_SEPARATOR}${pad(date.getMinutes())}`;
}
