import { SHARE_LINK } from '../constants/limits';

const COMBINING_MARKS = /[̀-ͯ]/g;
const NON_SLUG_CHARS = /[^a-z0-9]+/g;
const EDGE_DASHES = /^-+|-+$/g;
const JOB_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const SEPARATOR = '-';

// "Thu hoạch tôm" → "thu-hoach-tom"
export function slugifyTitle(title: string): string {
  const plain = title.normalize('NFD').replace(COMBINING_MARKS, '').replace(/đ/gi, 'd');
  const dashed = plain.toLowerCase().replace(NON_SLUG_CHARS, SEPARATOR);
  return dashed.slice(0, SHARE_LINK.slugTitleMaxLength).replace(EDGE_DASHES, '');
}

export function buildJobSlug(id: string, title: string): string {
  const titlePart = slugifyTitle(title);
  return titlePart ? `${id}${SEPARATOR}${titlePart}` : id;
}

// Mã tin luôn nằm ở đầu; phần tiêu đề chỉ để đẹp link nên sai tiêu đề vẫn mở đúng tin.
export function parseJobId(slug: string): string | null {
  const match = JOB_ID_PATTERN.exec(slug);
  return match ? match[0].toLowerCase() : null;
}

export function buildShareUrl(baseUrl: string, id: string, title: string): string {
  const base = baseUrl.replace(/\/+$/, '');
  return `${base}${SHARE_LINK.pathPrefix}/${buildJobSlug(id, title)}`;
}
