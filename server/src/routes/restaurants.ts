import { Router } from "express";
import type { Store } from "../data/store.js";
import { getDayName } from "../lib/days.js";
import { parseISODate, toISODate } from "../lib/dates.js";
import { isOpenNow } from "../lib/isOpenNow.js";

export function restaurantsRouter(store: Store, now: () => Date) {
  const router = Router();

  // GET /api/restaurants
  router.get("/", (_req, res) => {
    const at = now();
    res.json(
      store.list().map((r) => ({
        id: r.id,
        name: r.name,
        city: r.city,
        openNow: isOpenNow(r, at),
      }))
    );
  });

  // GET /api/restaurants/:id
  router.get("/:id", (req, res) => {
    const restaurant = store.get(req.params.id);
    if (!restaurant) {
      res.status(404).json({ error: "Restaurant not found" });
      return;
    }
    res.json(restaurant);
  });

  // GET /api/restaurants/:id/hours?date=YYYY-MM-DD
  // Returns the opening hours for a single day (defaults to today).
  router.get("/:id/hours", (req, res) => {
    const restaurant = store.get(req.params.id);
    if (!restaurant) {
      res.status(404).json({ error: "Restaurant not found" });
      return;
    }

    let date = now();
    if (typeof req.query.date === "string") {
      const parsed = parseISODate(req.query.date);
      if (!parsed) {
        res.status(400).json({ error: "date must be YYYY-MM-DD" });
        return;
      }
      date = parsed;
    }

    const isoDate = toISODate(date);
    const day = getDayName(date);
    const closed = restaurant.closures.includes(isoDate);

    res.json({
      date: isoDate,
      day,
      closed,
      hours: closed ? null : restaurant.weeklyHours[day],
    });
  });

  // POST //api/restaurants/:id/closures
  router.post("/:id/closures", (req, res) => {
    const date = req.body?.date;
    const id = req.params.id;

    if (typeof date !== "string" || !parseISODate(date)) {
      res.status(400).json({ error: "Invalid date" });
      return;
    }
    if (date < toISODate(now())) {
      res.status(400).json({ error: "Date is in the past" });
      return;
    }

    const closures = store.addClosure(id, date);

    if (!closures) {
      res.status(404).json({ error: "Restaurant not found" });
      return;
    }

    res.status(201).json(closures);
  });

  return router;
}
