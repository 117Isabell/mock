import type { Restaurant } from '../types.js';
import { seedRestaurants } from './restaurants.js';

/**
 * A tiny in-memory store. In production this would be PostgreSQL or Firestore.
 * `createStore` gives each test its own copy of the seed data.
 */
export function createStore(initial: Restaurant[] = seedRestaurants) {
  const restaurants: Restaurant[] = structuredClone(initial);

  return {
    list(): Restaurant[] {
      return restaurants;
    },
    get(id: string): Restaurant | undefined {
      return restaurants.find((r) => r.id === id);
    },
  };
}

export type Store = ReturnType<typeof createStore>;
