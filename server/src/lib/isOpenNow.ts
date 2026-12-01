import type { Restaurant } from '../types.js';
import { toISODate, toMinutes } from './dates.js';
import { getDayName } from './days.js';

const MINUTES_PER_DAY = 24 * 60;

/**
 * Is the restaurant open at the given moment (local time)?
 *
 * A moment can fall in one of two trading days:
 *  - today's trading, from today's open time, or
 *  - yesterday's trading, if yesterday's hours ran past midnight.
 *
 * Open is inclusive, close is exclusive. A closure date closes the whole
 * trading day that starts on that date, including hours after midnight.
 */
export function isOpenNow(restaurant: Restaurant, date: Date): boolean {
  const minutes = date.getHours() * 60 + date.getMinutes();

  const yesterday = new Date(date);
  yesterday.setDate(date.getDate() - 1);

  return (
    // Today's trading: today's minutes measured from today's midnight.
    isWithinTradingDay(restaurant, date, minutes) ||
    // Yesterday's trading: the same moment is 24h+ after yesterday's midnight.
    isWithinTradingDay(restaurant, yesterday, minutes + MINUTES_PER_DAY)
  );
}

/**
 * Is `minutesSinceStart` (minutes after midnight at the start of `tradingDay`)
 * within that day's opening period?
 */
function isWithinTradingDay(restaurant: Restaurant, tradingDay: Date, minutesSinceStart: number): boolean {
  if (restaurant.closures.includes(toISODate(tradingDay))) return false;

  const period = restaurant.weeklyHours[getDayName(tradingDay)];
  if (!period) return false;

  const open = toMinutes(period.open);
  let close = toMinutes(period.close);
  // Closing earlier than opening means the hours run past midnight.
  if (close <= open) close += MINUTES_PER_DAY;

  return minutesSinceStart >= open && minutesSinceStart < close;
}
