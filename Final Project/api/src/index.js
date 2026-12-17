import { createApp } from './app.js';
import { config } from './config.js';

const app = createApp();
app.listen(config.port, () => {
  console.log(`PanHeritage API listening on http://localhost:${config.port}`);
  if (!config.isProd) console.log('Development mode: demo admin login enabled (see README).');
});
