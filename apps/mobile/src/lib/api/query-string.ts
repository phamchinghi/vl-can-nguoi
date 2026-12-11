const PAIR_SEPARATOR = '&';

// Ghép tham số thành chuỗi truy vấn; Hermes chưa có URLSearchParams.toString đầy đủ.
export function buildQueryString(params: Record<string, string | number>): string {
  return Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join(PAIR_SEPARATOR);
}
