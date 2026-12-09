import type { RestaurantSummary } from './types';

export async function fetchRestaurants(): Promise<RestaurantSummary[]> {
  const res = await fetch('/api/restaurants');
  return res.json();
}

/**
 * Adds a one-off closure date for a restaurant.
 * Resolves with the updated list of closures, or throws with the server's error message.
 */
export async function addClosure(restaurantId: string, date: string): Promise<string[]> {
  let res: Response;
  try {
    res = await fetch(`/api/restaurants/${encodeURIComponent(restaurantId)}/closures`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    });
  } catch {
    throw new Error("Couldn't reach the server. Check your connection and try again.");
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.error ?? 'Could not add the closure. Please try again.');
  }
  return body;
}
