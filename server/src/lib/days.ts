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
  return DAYS[date.getDay()];
}
