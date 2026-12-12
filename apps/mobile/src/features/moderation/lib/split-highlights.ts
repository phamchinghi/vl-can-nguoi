export interface TextPart {
  text: string;
  isMatch: boolean;
}

function findNext(lower: string, from: number, keywords: readonly string[]) {
  let best: { start: number; length: number } | null = null;
  for (const keyword of keywords) {
    const start = lower.indexOf(keyword.toLowerCase(), from);
    if (start === -1) continue;
    if (best === null || start < best.start) best = { start, length: keyword.length };
  }
  return best;
}

// Tách văn bản thành các đoạn để tô sáng từ khóa bị bắt (không phân biệt hoa thường).
export function splitHighlights(text: string, keywords: readonly string[]): TextPart[] {
  const lower = text.toLowerCase();
  const parts: TextPart[] = [];
  let cursor = 0;
  let match = findNext(lower, cursor, keywords);
  while (match) {
    if (match.start > cursor) parts.push({ text: text.slice(cursor, match.start), isMatch: false });
    cursor = match.start + match.length;
    parts.push({ text: text.slice(match.start, cursor), isMatch: true });
    match = findNext(lower, cursor, keywords);
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), isMatch: false });
  return parts;
}
