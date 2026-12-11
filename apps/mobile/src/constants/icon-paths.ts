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
  phone: {
    paths: [
      'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    ],
    strokeWidth: STROKE,
  },
  chat: {
    paths: ['M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'],
    strokeWidth: STROKE,
  },
  pin: {
    paths: ['M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z'],
    circles: [[12, 9.5, 2.5]],
    strokeWidth: STROKE,
  },
  clock: { paths: ['M12 7v5l3 2'], circles: [[12, 12, 9]], strokeWidth: STROKE },
  users: {
    paths: ['M2.5 20a6.5 6.5 0 0 1 13 0', 'M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6'],
    circles: [[9, 8, 3.5]],
    strokeWidth: STROKE,
  },
  inbox: { paths: ['M3 13h5l2 3h4l2-3h5', 'M5 5h14l2 8v6H3v-6z'], strokeWidth: STROKE },
  wifiOff: {
    paths: [
      'M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 11 5',
    ],
    strokeWidth: STROKE,
  },
  shield: {
    paths: ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', 'm9 12 2 2 4-4'],
    strokeWidth: STROKE,
  },
  ban: { paths: ['M5.6 5.6l12.8 12.8'], circles: [[12, 12, 9]], strokeWidth: STROKE },
  search: { paths: ['m20 20-3.5-3.5'], circles: [[11, 11, 7]], strokeWidth: STROKE },
  filter: { paths: ['M4 6h16M7 12h10M10 18h4'], strokeWidth: STROKE },
  plus: { paths: ['M12 5v14M5 12h14'], strokeWidth: STROKE_BOLD },
  user: { paths: ['M4 21a8 8 0 0 1 16 0'], circles: [[12, 8, 4]], strokeWidth: STROKE },
} as const satisfies Record<string, IconShape>;

export type IconName = keyof typeof ICONS;
