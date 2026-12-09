import { ContactChannel, JobEventType } from '@can-nguoi/shared';

export const CONTACT_RATE_KEYS = {
  count: (userId: string) => `contact:rate:${userId}`,
  block: (userId: string) => `contact:block:${userId}`,
} as const;

export const CLICK_EVENT_BY_CHANNEL: Record<ContactChannel, JobEventType> = {
  [ContactChannel.Call]: JobEventType.CallClick,
  [ContactChannel.Zalo]: JobEventType.ZaloClick,
  [ContactChannel.Facebook]: JobEventType.FacebookClick,
};

// Liên hệ là dữ liệu nhạy cảm: không cho bộ nhớ đệm giữ lại.
export const NO_STORE = 'no-store';
export const CACHE_CONTROL_HEADER = 'Cache-Control';
