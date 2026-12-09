// Đường vẽ biểu tượng lấy nguyên từ can-nguoi-binh-dai/ui/man-hinh.html (khung 24x24).
export interface IconShape {
  paths: readonly string[];
  circles?: readonly (readonly [number, number, number])[];
  rects?: readonly { x: number; y: number; width: number; height: number; rx: number }[];
  strokeWidth: number;
}

export const ICON_VIEWBOX = '0 0 24 24';
const STROKE = 2;
const STROKE_BOLD = 2.5;

export const ICONS = {
  back: { paths: ['m15 18-6-6 6-6'], strokeWidth: STROKE },
  close: { paths: ['M6 6l12 12M18 6 6 18'], strokeWidth: STROKE },
  info: { paths: ['M12 11v5M12 8h.01'], circles: [[12, 12, 9]], strokeWidth: STROKE },
  check: { paths: ['m5 12 5 5 9-10'], strokeWidth: STROKE_BOLD },
  home: { paths: ['M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z'], strokeWidth: STROKE },
  bookmark: { paths: ['M6 3h12v18l-6-4-6 4z'], strokeWidth: STROKE },
  lock: {
    paths: ['M8 11V8a4 4 0 0 1 8 0v3'],
    rects: [{ x: 5, y: 11, width: 14, height: 10, rx: 2 }],
    strokeWidth: STROKE,
  },
  plus: { paths: ['M12 5v14M5 12h14'], strokeWidth: STROKE_BOLD },
  user: { paths: ['M4 21a8 8 0 0 1 16 0'], circles: [[12, 8, 4]], strokeWidth: STROKE },
} as const satisfies Record<string, IconShape>;

export type IconName = keyof typeof ICONS;
