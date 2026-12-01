import { Router } from 'express';
import type { Store } from '../data/store.js';
import { getDayName } from '../lib/days.js';
import { parseISODate, toISODate } from '../lib/dates.js';
import { isOpenNow } from '../lib/isOpenNow.js';

export function restaurantsRouter(store: Store, now: () => Date) {
  const router = Router();

  // GET /api/restaurants
  router.get('/', (_req, res) => {
    const at = now();
    res.json(
      store.list().map((r) => ({
        id: r.id,
        name: r.name,
        city: r.city,
        openNow: isOpenNow(r, at),
      })),
    );
  });

  // GET /api/restaurants/:id
  router.get('/:id', (req, res) => {
    const restaurant = store.get(req.params.id);
    if (!restaurant) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }
    res.json(restaurant);
  });

  // GET /api/restaurants/:id/hours?date=YYYY-MM-DD
  // Returns the opening hours for a single day (defaults to today).
  router.get('/:id/hours', (req, res) => {
    const restaurant = store.get(req.params.id);
    if (!restaurant) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }

    let date = now();
    if (typeof req.query.date === 'string') {
      const parsed = parseISODate(req.query.date);
      if (!parsed) {
        res.status(400).json({ error: 'date must be YYYY-MM-DD' });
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

  // POST /api/restaurants/:id/closures  { "date": "YYYY-MM-DD" }
  // Closes the restaurant for one trading day. Returns the updated closures.
  router.post('/:id/closures', (req, res) => {
    if (!store.get(req.params.id)) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }

    const date = req.body?.date;
    if (typeof date !== 'string' || !parseISODate(date)) {
      res.status(400).json({ error: 'date must be a real date in the format YYYY-MM-DD' });
      return;
    }

    // ISO date strings sort chronologically, so a string comparison is enough.
    if (date < toISODate(now())) {
      res.status(400).json({ error: 'date must be today or in the future' });
      return;
    }

    res.status(201).json(store.addClosure(req.params.id, date));
  });

  return router;
}
