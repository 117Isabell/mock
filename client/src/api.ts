import type { RestaurantSummary } from './types';

async function readError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    if (body && typeof body.error === 'string') return body.error;
  } catch {
    // Not JSON; fall through to the generic message.
  }
  return `Request failed (${res.status})`;
}

export async function fetchRestaurants(): Promise<RestaurantSummary[]> {
  const res = await fetch('/api/restaurants');
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}

export async function addClosure(restaurantId: string, date: string): Promise<string[]> {
  const res = await fetch(`/api/restaurants/${encodeURIComponent(restaurantId)}/closures`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date }),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json();
}
