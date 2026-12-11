// Lấy từ can-nguoi-binh-dai/ui/DESIGN.md (phong cách A), khớp token của app.
export const WEB_COLORS = {
  bg: '#F5F7FA',
  surface: '#FFFFFF',
  border: '#E3E7ED',
  text: '#0F172A',
  muted: '#64748B',
  accent: '#1D6FD8',
  onAccent: '#FFFFFF',
  warnBg: '#FFF7E6',
  warn: '#7A4B00',
} as const;

export const WEB_SIZES = { pageWidth: 560, radius: 12, gap: 16, pad: 20 } as const;
export const WEB_FONT = 'BeVietnamPro, system-ui, sans-serif';
export const OG_IMAGE = { width: 1200, height: 630 } as const;
export const OG_FONT = { name: 'BeVietnamPro', weight: 600 } as const;
