const SECONDS_PER_MINUTE = 60;
const SECONDS_PAD = 2;
const PHONE_PATTERN = /^(\d{4})(\d{3})(\d{3})$/;

// 42 giây thành "0:42", như bản mẫu.
export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = String(totalSeconds % SECONDS_PER_MINUTE).padStart(SECONDS_PAD, '0');
  return `${minutes}:${seconds}`;
}

// 0912345678 thành "0912 345 678"; số lạ giữ nguyên.
export function formatPhoneDisplay(phone: string): string {
  return phone.replace(PHONE_PATTERN, '$1 $2 $3');
}
