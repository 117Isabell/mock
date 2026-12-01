import type { RestaurantSummary } from './types';

export async function fetchRestaurants(): Promise<RestaurantSummary[]> {
  const res = await fetch('/api/restaurants');
  return res.json();
}
