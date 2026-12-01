export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

/** Times are 24h "HH:MM" strings in the restaurant's local time. */
export interface OpeningPeriod {
  open: string;
  close: string;
}

export interface Restaurant {
  id: string;
  name: string;
  city: string;
  /** null means closed all day. */
  weeklyHours: Record<DayOfWeek, OpeningPeriod | null>;
  /** One-off closure dates, "YYYY-MM-DD". */
  closures: string[];
}
