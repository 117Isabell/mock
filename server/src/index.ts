import 'dotenv/config';
import { createApp } from './app.js';

const port = process.env.PORT;
if (!port) {
  throw new Error('PORT is not set');
}

const app = createApp({ clientOrigin: process.env.CLIENT_ORIGIN });

app.listen(Number(port), () => {
  console.log(`API listening on http://localhost:${port}`);
});
