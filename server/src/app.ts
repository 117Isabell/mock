import express from 'express';
import cors from 'cors';
import { createStore, type Store } from './data/store.js';
import { restaurantsRouter } from './routes/restaurants.js';

interface AppOptions {
  store?: Store;
  /** Injectable clock so tests can control "now". */
  now?: () => Date;
  clientOrigin?: string;
}

export function createApp({ store = createStore(), now = () => new Date(), clientOrigin }: AppOptions = {}) {
  const app = express();
  app.use(cors(clientOrigin ? { origin: clientOrigin } : undefined));
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/restaurants', restaurantsRouter(store, now));

  return app;
}
