// Token giao diện phong cách A, lấy từ can-nguoi-binh-dai/ui/DESIGN.md. Không viết màu hay số pixel ở nơi khác.
export const COLORS = {
  bg: '#F5F7FA',
  surface: '#FFFFFF',
  border: '#E3E7ED',
  text: '#0F172A',
  muted: '#64748B',
  accent: '#1D6FD8',
  accentSoft: '#E8F1FD',
  urgent: '#D93A3F',
  urgentSoft: '#FDECEC',
  ok: '#16A34A',
  warnBg: '#FFF7E6',
  warn: '#7A4B00',
  onAccent: '#FFFFFF',
  overlay: 'rgba(15, 23, 42, 0.4)',
} as const;

export const SPACING = { xs: 4, sm: 8, md: 10, lg: 14, xl: 16, xxl: 24 } as const;
export const RADIUS = { card: 12, control: 8, pill: 999 } as const;
export const BORDER_WIDTH = 1;
export const HIT_SLOP_MIN = 40;
export const BUTTON_HEIGHT = 46;
export const INPUT_HEIGHT = 46;
export const TAB_BAR_HEIGHT = 56;
export const SHEET_MAX_HEIGHT_RATIO = 0.85;

export const FONT_FAMILY = {
  regular: 'BeVietnamPro_400Regular',
  medium: 'BeVietnamPro_500Medium',
  semibold: 'BeVietnamPro_600SemiBold',
  bold: 'BeVietnamPro_700Bold',
  extrabold: 'BeVietnamPro_800ExtraBold',
} as const;

export const FONT_SIZE = {
  caption: 12,
  body: 14,
  cardTitle: 15,
  button: 15,
  screenTitle: 20,
} as const;
export const LINE_HEIGHT = { body: 20, title: 26 } as const;
export const DISABLED_OPACITY = 0.5;
