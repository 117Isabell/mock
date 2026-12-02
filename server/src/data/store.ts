import type { Restaurant } from "../types.js";
import { seedRestaurants } from "./restaurants.js";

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
    addClosure(id: string, date: string): string[] | undefined {
      const restaurant = restaurants.find((r) => r.id === id);
      if (!restaurant) return undefined;

      if (!restaurant.closures.includes(date)) {
        restaurant.closures.push(date);
      }
      return restaurant.closures;
    },
  };
}

export type Store = ReturnType<typeof createStore>;

// Test adding a closure throough the API : Done
// add a store method and a POST FOR A VALID DATE: done
// TEST AN HANDLE invalid dates, past dates, missing restaurants, and duplicates 
// add a client form and show success or errors
// run server tests and type-check
