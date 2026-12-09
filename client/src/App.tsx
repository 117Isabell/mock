import { useEffect, useState } from "react";
import { fetchRestaurants } from "./api";
import type { RestaurantSummary } from "./types";
import ClosureForm from "./components/ClosureForm";
import { RestaurantList } from "./components/RestaurantList";

export function App() {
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
  return (
    <main className="app">
      <header>
        <h1>Restaurant opening hours</h1>
      </header>
      <RestaurantList restaurants={restaurants} status={status} />
      <ClosureForm restaurants={restaurants} />
    </main>
  );
}
