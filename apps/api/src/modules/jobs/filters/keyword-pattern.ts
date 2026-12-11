const LIKE_SPECIALS = /[\\%_]/g;

// Thoát ký tự đặc biệt của LIKE để từ khóa "50%" không khớp mọi thứ.
export function toContainsPattern(keyword: string): string {
  return `%${keyword.replace(LIKE_SPECIALS, '\\$&')}%`;
}
