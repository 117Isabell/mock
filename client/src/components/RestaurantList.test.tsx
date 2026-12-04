import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { App } from "../App";
import type { RestaurantSummary } from "../types";
import { RestaurantList } from "./RestaurantList";

const restaurants: RestaurantSummary[] = [
  { id: "camden", name: "Camden High Street", city: "London", openNow: true },
  {
    id: "broad-street",
    name: "Broad Street",
    city: "Birmingham",
    openNow: false,
  },
];

function mockFetchResponse(body: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => body,
    })
  );
}

function mockFetchFailure() {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));
}

describe("RestaurantList", () => {
  it("renders a row for each restaurant", async () => {
    mockFetchResponse(restaurants);
    render(<RestaurantList restaurants={restaurants} status={"success"} />);

    expect(await screen.findByText("Camden High Street")).toBeInTheDocument();
    expect(screen.getByText("Broad Street")).toBeInTheDocument();
  });

  it("shows a loading state, then an Open now / Closed badge for each restaurant", async () => {
    mockFetchResponse(restaurants);
    const { rerender } = render(
      <RestaurantList restaurants={restaurants} status="loading" />
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    rerender(<RestaurantList restaurants={restaurants} status={"success"} />);

    const camden = (await screen.findByText("Camden High Street")).closest(
      "li"
    )!;
    const broadStreet = screen.getByText("Broad Street").closest("li")!;

    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    expect(within(camden).getByText("Open now")).toBeInTheDocument();
    expect(within(broadStreet).getByText("Closed")).toBeInTheDocument();
  });

  it("shows an error when the request fails", async () => {
    mockFetchFailure();
    render(<RestaurantList restaurants={restaurants} status={"error"} />);

    expect(
      await screen.findByText(/Could not load restaurants/i)
    ).toBeInTheDocument();
  });
});
