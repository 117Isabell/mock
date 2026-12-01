# Opening Hours

A small internal tool for managing restaurant opening hours. Restaurant teams and support staff use it to check whether a restaurant is open, and the same data feeds delivery platforms and the customer website.

It's a monorepo with two npm workspaces:

| Folder    | What it is                                                         |
| --------- | ------------------------------------------------------------------ |
| `server/` | Node + TypeScript API (Express). Data is held in memory.           |
| `client/` | React + TypeScript app (Vite). Proxies `/api` to the server.       |

Tests use Vitest, Supertest (API) and React Testing Library (UI).

## Getting started

You'll need Node 22 or later.

```bash
npm install
```

All the scripts live in the root `package.json`. The server needs some config before it will start; look in `server/`.

The client runs on http://localhost:5173 and the API on http://localhost:4000.

## Data model

```ts
interface Restaurant {
  id: string;
  name: string;
  city: string;
  weeklyHours: Record<DayOfWeek, { open: string; close: string } | null>; // null = closed all day
  closures: string[]; // one-off closure dates, "YYYY-MM-DD"
}
```

Times are 24 hour `"HH:MM"` strings in the restaurant's local time.

## API

| Method | Path                                         | Notes                                          |
| ------ | -------------------------------------------- | ---------------------------------------------- |
| GET    | `/api/health`                                |                                                |
| GET    | `/api/restaurants`                           | Summary list, including `openNow`              |
| GET    | `/api/restaurants/:id`                       | Full restaurant                                |
| GET    | `/api/restaurants/:id/hours?date=YYYY-MM-DD` | Hours for one day. `date` defaults to today.   |

## Your tasks

Some tests are failing. Work through the tasks in order. Talk us through what you're doing as you go, and don't worry if you don't finish them all.

### 1. Wrong day's hours (bug)

Support have reported that the hours endpoint shows the wrong day's hours. For example, on a Sunday it shows Monday's hours. Find and fix the bug.

### 2. Is it open right now? (backend feature)

`GET /api/restaurants` returns `openNow` for each restaurant, but it's always `false`. Implement `isOpenNow(restaurant, date)` in `server/src/lib/isOpenNow.ts`.

Rules:

- A restaurant is open from its `open` time (inclusive) to its `close` time (exclusive).
- If `close` is earlier than `open` (for example `17:00` to `01:00`), the hours run past midnight into the next morning.
- A day set to `null` means closed all day.
- A closure date closes the whole trading day that **starts** on that date, including any hours that run past midnight.

### 3. Open now badge (frontend feature)

On the restaurant list, show an **Open now** or **Closed** badge for each restaurant. While the list is loading, show a loading message. If the request fails, show a friendly error message instead of a blank page.

### 4. Add a closure (stretch)

Support staff need to close a restaurant for a day, for example for a refit.

- Add `POST /api/restaurants/:id/closures` with a JSON body `{ "date": "YYYY-MM-DD" }`.
- Return `201` with the updated list of closures.
- Return `400` if the date is invalid or in the past, `404` for an unknown restaurant, and don't add duplicates.
- Add a small form to the client to use it.

There are no tests for this one yet. Writing them is part of the task.

### 5. Discussion

We'll finish with a short conversation about the design. No code needed.
