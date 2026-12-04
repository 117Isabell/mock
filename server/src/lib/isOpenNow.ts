import type { Restaurant } from "../types.js";
import { toISODate } from "./dates.js";
import { getDayName } from "./days.js";

/**
 * Is the restaurant open at the given moment (local time)?
 *
 * TODO: not implemented yet. See README, task 2.
 */

export function isOpenNow(restaurant: Restaurant, date: Date): boolean {
  const day = getDayName(date);
  const hour = restaurant.weeklyHours[day];
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const yesterday = new Date(date);
  yesterday.setDate(yesterday.getDate() - 1); //shift start date

  const previousHour = restaurant.weeklyHours[getDayName(yesterday)];
  const time = `${hh}:${mm}`;

  if (
    previousHour &&
    !restaurant.closures.includes(toISODate(yesterday)) &&
    previousHour.close < previousHour.open &&
    time < previousHour.close
  ) {
    return true;
  }

  if (restaurant.closures.includes(toISODate(date))) return false;

  if (!hour) return false;
  // close < open return time
  if (hour.close < hour.open) {
    return time >= hour.open;
  }

  return time >= hour.open && time < hour.close;
}
