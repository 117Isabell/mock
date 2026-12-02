import { describe, expect, it } from "vitest";
import { isOpenNow } from "../src/lib/isOpenNow.js";
import { seedRestaurants } from "../src/data/restaurants.js";

const restaurant = (id: string) => {
  const found = seedRestaurants.find((r) => r.id === id);
  if (!found) throw new Error(`No seed restaurant ${id}`);
  return found;
};

/** Local time helper: at('2026-12-02', '12:00') */
const at = (isoDate: string, time: string) => new Date(`${isoDate}T${time}:00`);

describe("isOpenNow", () => {
  it("handles regular hours, closed days and closure dates", () => {
    const camden = restaurant("camden"); // Wed 11:30 to 22:00

    // Wednesday 2 December 2026
    expect(isOpenNow(camden, at("2026-12-02", "11:29"))).toBe(false);
    expect(isOpenNow(camden, at("2026-12-02", "11:30"))).toBe(true);
    expect(isOpenNow(camden, at("2026-12-02", "21:59"))).toBe(true);
    expect(isOpenNow(camden, at("2026-12-02", "22:00"))).toBe(false);

    // Broad Street doesn't open on Mondays (30 November 2026)
    expect(
      isOpenNow(restaurant("broad-street"), at("2026-11-30", "13:00"))
    ).toBe(false);

    // Christmas Day is a closure date for Camden (a Friday)
    expect(isOpenNow(camden, at("2026-12-25", "13:00"))).toBe(false);
  });

  it("handles hours that run past midnight", () => {
    const deansgate = restaurant("deansgate"); // Fri 17:00 to 01:00, Sat 12:00 to 01:00

    // Friday 4 December
    expect(isOpenNow(deansgate, at("2026-12-04", "16:59"))).toBe(false);
    expect(isOpenNow(deansgate, at("2026-12-04", "23:30"))).toBe(true);

    // Early Saturday morning is still Friday night's trading
    expect(isOpenNow(deansgate, at("2026-12-05", "00:30"))).toBe(true);
    expect(isOpenNow(deansgate, at("2026-12-05", "01:00"))).toBe(false);
    expect(isOpenNow(deansgate, at("2026-12-05", "11:00"))).toBe(false);

    // Early Sunday morning is still Saturday night's trading
    expect(isOpenNow(deansgate, at("2026-12-06", "00:30"))).toBe(true);

    // Friday 25 December is a closure, so the early hours of Saturday 26th are closed too
    expect(isOpenNow(deansgate, at("2026-12-26", "00:30"))).toBe(false);
  });
});
