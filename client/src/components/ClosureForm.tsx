import { useState, type SubmitEvent } from "react";
import type { RestaurantSummary } from "../types";
import { addClosure } from "../api";

export default function ClosureForm({
  restaurants,
}: {
  restaurants: RestaurantSummary[];
}) {
  const [restaurantId, setRestaurantId] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    try {
      await addClosure(restaurantId, date);
      setMessage("Closure added successfully.");
    } catch {
      setMessage("could not add ClosureForm. Please try again.");
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="restaurant">restaurants</label>
      <select
        id="restaurant"
        value={restaurantId}
        onChange={(e) => setRestaurantId(e.target.value)}
      >
        {restaurants.map((restaurant) => (
          <option key={restaurant.id} value={restaurant.id}>
            {restaurant.name}
          </option>
        ))}
      </select>
      <button type="submit">add closure</button>
      <label>
        date
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      {message && <p role="status">{message}</p>}
    </form>
  );
}

// I will test successful submission
// minimal form that calls the existing api
// then add feedback, success and error handling
// test an error response and check whether the list needs refreshing
