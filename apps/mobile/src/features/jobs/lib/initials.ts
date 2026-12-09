const INITIAL_COUNT = 2;
const WORD_SEPARATOR = /\s+/;

// "Út Hiền" → "ÚH"; tên dài lấy hai chữ cuối ("Nguyễn Văn An" → "VA").
export function toInitials(name: string): string {
  const words = name.trim().split(WORD_SEPARATOR).filter(Boolean);
  return words
    .slice(-INITIAL_COUNT)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}
