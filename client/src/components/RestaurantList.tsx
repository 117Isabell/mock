import { useEffect, useState } from 'react';
import { fetchRestaurants } from '../api';
import type { RestaurantSummary } from '../types';
import { AddClosureForm } from './AddClosureForm';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; restaurants: RestaurantSummary[] };

export function RestaurantList() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    fetchRestaurants()
      .then((restaurants) => {
        if (!cancelled) setState({ status: 'loaded', restaurants });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error' });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === 'loading') {
    return <p role="status">Loading restaurants…</p>;
  }

  if (state.status === 'error') {
    return (
      <p role="alert" className="error">
        Sorry, we couldn't load the restaurants. Please try again in a moment.
      </p>
    );
  }

  const { restaurants } = state;

  return (
    <>
      <ul className="restaurant-list">
        {restaurants.map((restaurant) => (
          <li key={restaurant.id} className="restaurant">
            <div>
              <h2>{restaurant.name}</h2>
              <p className="city">{restaurant.city}</p>
            </div>
            <span className={`badge ${restaurant.openNow ? 'badge--open' : 'badge--closed'}`}>
              {restaurant.openNow ? 'Open now' : 'Closed'}
            </span>
          </li>
        ))}
      </ul>
      {restaurants.length > 0 && <AddClosureForm restaurants={restaurants} />}
    </>
  );
}
