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
  warnBorder: '#F2D9A6',
  zalo: '#0068FF',
  facebook: '#0866FF',
  onAccent: '#FFFFFF',
  disabled: '#CBD5E1',
  placeholder: '#94A3B8',
  checkboxBorder: '#94A3B8',
  infoBg: '#EEF1F5',
  overlay: 'rgba(15, 23, 42, 0.4)',
} as const;

export const SPACING = { xs: 4, sm: 8, md: 10, lg: 14, xl: 16, xxl: 24 } as const;
export const RADIUS = { card: 12, control: 8, pill: 999 } as const;
export const BORDER_WIDTH = 1;
export const STOPPED_OPACITY = 0.55;
export const HIT_SLOP_MIN = 40;
export const HIT_SLOP = { top: 10, bottom: 10, left: 10, right: 10 } as const;
export const BUTTON_HEIGHT = 46;
export const INPUT_HEIGHT = 44;
export const TAB_BAR_HEIGHT = 62;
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
  button: 14,
  label: 13,
  screenTitle: 20,
  otp: 22,
  emoji: 30,
  subtitle: 13,
  tabLabel: 10,
} as const;
export const LINE_HEIGHT = { subtitle: 18, body: 20, title: 26, emoji: 38, otp: 28 } as const;
export const DISABLED_OPACITY = 0.5;
export const CHECKBOX = { size: 20, radius: 5, borderWidth: 1.5 } as const;
export const ICON_SIZE = { base: 18, tab: 22, plus: 18, meta: 14 } as const;
export const PLUS_BUTTON = { size: 40, radius: 14, lift: -8 } as const;
export const BIG_ICON = { size: 64, radius: 32, glyph: 28, topOffset: 96 } as const;
export const ICON_BUTTON_SIZE = 38;
export const ICON_BUTTON_RADIUS = 19;
export const STEP_GAP = 6;
export const OTP_BOX = { width: 42, height: 52, gap: 8 } as const;
export const STEP_BAR_HEIGHT = 4;
export const FOCUS_RING_WIDTH = 3;
export const SELECTED_BORDER_WIDTH = 2;
export const PHONE_PREFIX_GAP = 8;
export const AVATAR_SIZE = 34;
export const AVATAR_RADIUS = 17;
export const BADGE_RADIUS = 6;
export const BADGE_PADDING_Y = 2;
export const LIST_GAP = 10;
export const TEXTAREA_MIN_HEIGHT = 96;
export const TEMPLATE_ICON_SIZE = 28;
export const SEGMENT_HEIGHT = 40;
export const DRAFT_SAVE_DELAY_MS = 500;
export const END_REACHED_THRESHOLD = 0.5;
export const LIST_BOTTOM_PADDING = 24;
