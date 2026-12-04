import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { RestaurantSummary } from "../types";
import ClosureForm from "./ClosureForm";

afterEach(() => vi.unstubAllGlobals());

const restaurants: RestaurantSummary[] = [
  { id: "camden", name: "Camden High Street", city: "London", openNow: true },
  {
    id: "broad-street",
    name: "Broad Street",
    city: "Birmingham",
    openNow: false,
  },
];

it("submit a closure", () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [],
  });
  vi.stubGlobal("fetch", fetchMock);

  render(<ClosureForm restaurants={restaurants} />);
  fireEvent.change(screen.getByLabelText(/restaurants/i), {
    target: { value: "camden" },
  });
  fireEvent.change(screen.getByLabelText(/date/i), {
    target: { value: "2030-12-25" },
  });

  fireEvent.click(screen.getByRole("button", { name: /add closure/i }));
  expect(fetchMock).toHaveBeenCalledWith(
    "/api/restaurants/camden/closures",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ date: "2030-12-25" }),
    })
  );
});
