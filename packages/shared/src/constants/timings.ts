// Hệ số quy đổi thời gian dùng chung.
export const TIME = {
  millisPerSecond: 1000,
  secondsPerMinute: 60,
  minutesPerHour: 60,
  hoursPerDay: 24,
} as const;

export const RELATIVE_TIME = { justNowMinutes: 1, yesterdayDays: 1 } as const;
