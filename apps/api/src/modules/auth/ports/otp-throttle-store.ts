export abstract class OtpThrottleStore {
  abstract isLocked(phone: string): Promise<boolean>;
  abstract lock(phone: string, seconds: number): Promise<void>;
  abstract recordWrongAttempt(phone: string, windowSeconds: number): Promise<number>;
  abstract resetAttempts(phone: string): Promise<void>;
  abstract acquireCooldown(phone: string, seconds: number): Promise<boolean>;
  abstract releaseCooldown(phone: string): Promise<void>;
  abstract countDailySends(phone: string): Promise<number>;
  abstract recordDailySend(phone: string, windowSeconds: number): Promise<void>;
}
