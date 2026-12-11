const DIACRITICS = /[̀-ͯ]/g;
const WHITESPACE = /\s+/g;
const D_STROKE = /đ/g;

// So khớp không phân biệt hoa thường, dấu và khoảng trắng thừa.
export function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .replace(D_STROKE, 'd')
    .replace(WHITESPACE, ' ')
    .trim();
}

export function containsSuspicious(texts: readonly string[], keywords: readonly string[]): boolean {
  const haystack = normalizeForMatch(texts.join(' '));
  return keywords.some((keyword) => haystack.includes(normalizeForMatch(keyword)));
}
