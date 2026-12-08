const PLACEHOLDER_PATTERN = /\{(\w+)\}/g;

export type MessageParams = Record<string, string | number>;

// Thay các chỗ {name} trong câu chữ bằng giá trị tương ứng. Thiếu giá trị thì giữ nguyên.
export function formatMessage(template: string, params: MessageParams = {}): string {
  return template.replace(PLACEHOLDER_PATTERN, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
