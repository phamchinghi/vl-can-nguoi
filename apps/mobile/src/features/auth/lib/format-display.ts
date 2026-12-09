const SECONDS_PER_MINUTE = 60;
const SECONDS_PAD = 2;

// 42 giây thành "0:42", như bản mẫu.
export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = String(totalSeconds % SECONDS_PER_MINUTE).padStart(SECONDS_PAD, '0');
  return `${minutes}:${seconds}`;
}
