import type { DayOfWeek } from "../types.js";

export const DAYS: DayOfWeek[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

/** Returns the day of the week for a date, in local time. */
export function getDayName(date: Date): DayOfWeek {
  return DAYS[date.getDay()];
}
