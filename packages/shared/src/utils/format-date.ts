const DATE_PART_COUNT = 3;
const DATE_SEPARATOR = '/';

// "2026-12-09" hoặc "2026-12-09T00:00:00.000Z" → "09/12/2026"
export function formatDate(isoDate: string): string {
  const parts = isoDate.slice(0, 'YYYY-MM-DD'.length).split('-');
  if (parts.length !== DATE_PART_COUNT) return isoDate;
  const [year, month, day] = parts;
  return [day, month, year].join(DATE_SEPARATOR);
}
