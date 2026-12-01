import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('GET /api/restaurants', () => {
  it('lists every restaurant with an openNow flag', async () => {
    const app = createApp();
    const res = await request(app).get('/api/restaurants');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(5);
    for (const restaurant of res.body) {
      expect(restaurant).toEqual({
        id: expect.any(String),
        name: expect.any(String),
        city: expect.any(String),
        openNow: expect.any(Boolean),
      });
    }
  });
});

describe('GET /api/restaurants/:id', () => {
  it('returns the full restaurant', async () => {
    const res = await request(createApp()).get('/api/restaurants/camden');

    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Camden High Street');
    expect(res.body.weeklyHours.monday).toEqual({ open: '11:30', close: '22:00' });
  });

  it('returns 404 for an unknown restaurant', async () => {
    const res = await request(createApp()).get('/api/restaurants/nope');
    expect(res.status).toBe(404);
  });
});
