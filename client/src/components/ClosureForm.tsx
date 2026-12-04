import type { RestaurantSummary } from "../types";

export default function ClosureForm({
  restaurants,
}: {
  restaurants: RestaurantSummary[];
}) {
  return null;
}

// I will test successful submission
// minimal form that calls the existing api
// then add feedback, success and error handling
// test an error response and check whether the list needs refreshing
