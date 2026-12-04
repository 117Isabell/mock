import type { RestaurantSummary } from "../types";

export function RestaurantList({
  restaurants,
  status,
}: {
  restaurants: RestaurantSummary[];
  status: "loading" | "success" | "error";
}) {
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
