import { useEffect, useState } from "react";
import { fetchRestaurants } from "../api";
import type { RestaurantSummary } from "../types";

export function RestaurantList() {
  const [restaurants, setRestaurants] = useState<RestaurantSummary[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );

  useEffect(() => {
    async function loadRestaurants() {
      try {
        const data = await fetchRestaurants();
        setRestaurants(data);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }
    void loadRestaurants();
  }, []);

  if (status === "loading") return <p>loading</p>;
  if (status === "error") return <p>Could not load restaurants</p>;

  return (
    <ul className="restaurant-list">
      {restaurants.map((restaurant) => (
        <li key={restaurant.id} className="restaurant">
          <div>
            <h2>{restaurant.name}</h2>
            <p className="city">{restaurant.city}</p>
            <span>{restaurant.openNow ? "Open now" : "Closed"}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
