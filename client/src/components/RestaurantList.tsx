import { useEffect, useState } from 'react';
import { fetchRestaurants } from '../api';
import type { RestaurantSummary } from '../types';

export function RestaurantList() {
  const [restaurants, setRestaurants] = useState<RestaurantSummary[]>([]);

  useEffect(() => {
    fetchRestaurants().then(setRestaurants);
  }, []);

  return (
    <ul className="restaurant-list">
      {restaurants.map((restaurant) => (
        <li key={restaurant.id} className="restaurant">
          <div>
            <h2>{restaurant.name}</h2>
            <p className="city">{restaurant.city}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
