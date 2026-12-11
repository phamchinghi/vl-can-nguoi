import type { OwnerReminderKind } from '@can-nguoi/shared';

export interface ReminderTarget {
  id: string;
  ownerId: string;
  title: string;
}

export interface OwnerReminder extends ReminderTarget {
  kind: OwnerReminderKind;
}

// Khoảng thời gian cần tìm tin: (from, to].
export interface TimeWindow {
  from: Date;
  to: Date;
}

export interface JobExpiryStore {
  expireDue(now: Date): Promise<number>;
  findExpiringSoon(window: TimeWindow, limit: number): Promise<ReminderTarget[]>;
  findAskCandidates(cutoff: Date, now: Date, limit: number): Promise<ReminderTarget[]>;
  markExpiringReminded(jobId: string, at: Date): Promise<void>;
  markAsked(jobId: string, at: Date): Promise<void>;
}

// Gửi nhắc cho người tuyển. Trả về true khi đã gửi được, để chỉ đánh dấu "đã nhắc" khi thật sự gửi.
export interface OwnerNotifier {
  send(reminder: OwnerReminder): Promise<boolean>;
}
