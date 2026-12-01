import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('GET /api/restaurants/:id/hours', () => {
  it('returns the hours for the requested day', async () => {
    const app = createApp();

    // 2026-12-02 is a Wednesday
    const wednesday = await request(app).get('/api/restaurants/camden/hours?date=2026-12-02');
    expect(wednesday.status).toBe(200);
    expect(wednesday.body).toEqual({
      date: '2026-12-02',
      day: 'wednesday',
      closed: false,
      hours: { open: '11:30', close: '22:00' },
    });

    // 2026-12-06 is a Sunday, and Cardiff Bay doesn't open on Sundays
    const sunday = await request(app).get('/api/restaurants/cardiff-bay/hours?date=2026-12-06');
    expect(sunday.status).toBe(200);
    expect(sunday.body).toEqual({
      date: '2026-12-06',
      day: 'sunday',
      closed: false,
      hours: null,
    });
  });

  it('marks closure dates as closed', async () => {
    const res = await request(createApp()).get('/api/restaurants/camden/hours?date=2026-12-25');

    expect(res.status).toBe(200);
    expect(res.body.closed).toBe(true);
    expect(res.body.hours).toBeNull();
  });

  it('returns 400 for a badly formatted date', async () => {
    const res = await request(createApp()).get('/api/restaurants/camden/hours?date=02-12-2026');
    expect(res.status).toBe(400);
  });

  it('returns 404 for an unknown restaurant', async () => {
    const res = await request(createApp()).get('/api/restaurants/nope/hours');
    expect(res.status).toBe(404);
  });
});
