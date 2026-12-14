import { app } from './app.js';
import { config } from './config.js';

app.listen(config.port, () => {
  console.log(`Guía API en http://localhost:${config.port}`);
  if (config.usingDefaultPassword) {
    console.warn('ADMIN_PASSWORD no está definido. Cambialo antes de publicar la guía.');
  }
});
