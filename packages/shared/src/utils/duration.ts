import { TIME } from '../constants/timings';

export function minutesToSeconds(minutes: number): number {
  return minutes * TIME.secondsPerMinute;
}

export function hoursToSeconds(hours: number): number {
  return minutesToSeconds(hours * TIME.minutesPerHour);
}

export function minutesToMillis(minutes: number): number {
  return minutesToSeconds(minutes) * TIME.millisPerSecond;
}

export function daysToMillis(days: number): number {
  return hoursToSeconds(days * TIME.hoursPerDay) * TIME.millisPerSecond;
}
