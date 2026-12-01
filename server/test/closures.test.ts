import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

// Fix "now" to Tuesday 1 December 2026, midday.
const now = () => new Date('2026-12-01T12:00:00');

describe('POST /api/restaurants/:id/closures', () => {
  it('adds a closure and returns 201 with the sorted closures', async () => {
    const app = createApp({ now });
    const res = await request(app).post('/api/restaurants/camden/closures').send({ date: '2026-12-10' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(['2026-12-10', '2026-12-25']);

    const hours = await request(app).get('/api/restaurants/camden/hours?date=2026-12-10');
    expect(hours.body.closed).toBe(true);
  });

  it('allows closing today', async () => {
    const res = await request(createApp({ now }))
      .post('/api/restaurants/camden/closures')
      .send({ date: '2026-12-01' });
    expect(res.status).toBe(201);
  });

  it('does not add duplicates', async () => {
    const app = createApp({ now });
    await request(app).post('/api/restaurants/camden/closures').send({ date: '2026-12-10' });
    const res = await request(app).post('/api/restaurants/camden/closures').send({ date: '2026-12-10' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(['2026-12-10', '2026-12-25']);
  });

  it.each([
    ['missing', {}],
    ['not a string', { date: 20261210 }],
    ['badly formatted', { date: '10-12-2026' }],
    ['not a real date', { date: '2026-02-30' }],
    ['in the past', { date: '2026-11-30' }],
  ])('returns 400 when the date is %s', async (_label, body) => {
    const res = await request(createApp({ now })).post('/api/restaurants/camden/closures').send(body);
    expect(res.status).toBe(400);
    expect(res.body.error).toEqual(expect.any(String));
  });

  it('returns 404 for an unknown restaurant', async () => {
    const res = await request(createApp({ now }))
      .post('/api/restaurants/nope/closures')
      .send({ date: '2026-12-10' });
    expect(res.status).toBe(404);
  });
});
