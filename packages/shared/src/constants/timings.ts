// Hệ số quy đổi thời gian dùng chung.
export const TIME = {
  millisPerSecond: 1000,
  secondsPerMinute: 60,
  minutesPerHour: 60,
  hoursPerDay: 24,
} as const;

// Ngày làm việc tính theo giờ Việt Nam (UTC+7) cho các giới hạn "trong ngày".
export const VIETNAM_UTC_OFFSET_HOURS = 7;

export const RELATIVE_TIME = { justNowMinutes: 1, yesterdayDays: 1 } as const;
