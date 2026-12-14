import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const adminPassword = process.env.ADMIN_PASSWORD ?? 'pocito-admin';

if (process.env.NODE_ENV === 'production' && !process.env.ADMIN_PASSWORD) {
  throw new Error('Definí ADMIN_PASSWORD antes de levantar la API en producción.');
}

export const config = {
  port: Number(process.env.PORT ?? 4010),
  adminUser: process.env.ADMIN_USER ?? 'admin',
  adminPassword,
  usingDefaultPassword: !process.env.ADMIN_PASSWORD,
  databasePath: path.resolve(root, process.env.DATABASE_PATH ?? './data/guia.sqlite'),
  uploadsDir: path.resolve(root, 'uploads'),
  staticDir: path.resolve(root, '../guia/dist'),
  serveStatic: process.env.SERVE_STATIC === '1',
};
