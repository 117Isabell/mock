import type { DayOfWeek } from '../types.js';

export const DAYS: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

/** Returns the day of the week for a date, in local time. */
export function getDayName(date: Date): DayOfWeek {
  // Date#getDay() is 0 for Sunday, but DAYS starts on Monday.
  return DAYS[(date.getDay() + 6) % 7];
}
