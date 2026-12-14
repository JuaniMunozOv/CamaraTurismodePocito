import crypto from 'node:crypto';
import fs from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { config } from './config.js';
import { HttpError } from './errors.js';
import {
  DEFAULT_CONFIG,
  FAQ,
  HOURS_REQUIRED,
  ITEMS,
  SECTIONS,
  SECTION_SLUGS,
  type SectionSlug,
} from './seed-data.js';

fs.mkdirSync(config.uploadsDir, { recursive: true });
fs.mkdirSync(config.databasePath.replace(/[/\\][^/\\]+$/, ''), { recursive: true });

export const db = new DatabaseSync(config.databasePath);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS sections (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    icon TEXT NOT NULL,
    sort_order INTEGER NOT NULL,
    published INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    section_slug TEXT NOT NULL REFERENCES sections(slug),
    titulo TEXT NOT NULL,
    descripcion TEXT NOT NULL DEFAULT '',
    imagen_url TEXT,
    link_url TEXT,
    lat REAL,
    lng REAL,
    direccion TEXT,
    telefono TEXT,
    notas TEXT,
    horario TEXT,
    recomendado INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS faq (
    id TEXT PRIMARY KEY,
    pregunta TEXT NOT NULL,
    respuesta TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS config (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token TEXT PRIMARY KEY,
    expires_at TEXT NOT NULL
  );
`);

function seedIfEmpty() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM sections').get() as { n: number };
  if (count.n > 0) return;

  const insertSection = db.prepare(
    `INSERT INTO sections (slug, title, description, icon, sort_order, published)
     VALUES (?, ?, ?, ?, ?, 1)`,
  );
  const insertItem = db.prepare(
    `INSERT INTO items (
      id, section_slug, titulo, descripcion, imagen_url, link_url, lat, lng,
      direccion, telefono, notas, horario, recomendado, sort_order, published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
  );
  const insertFaq = db.prepare(
    `INSERT INTO faq (id, pregunta, respuesta, sort_order, published) VALUES (?, ?, ?, ?, 1)`,
  );
  const insertConfig = db.prepare('INSERT INTO config (key, value) VALUES (?, ?)');

  db.exec('BEGIN');
  try {
    for (const section of SECTIONS) {
      insertSection.run(section.slug, section.title, section.description, section.icon, section.sort_order);
    }
    for (const item of ITEMS) {
      insertItem.run(
        item.id,
        item.section_slug,
        item.titulo,
        item.descripcion,
        item.imagen_url ?? null,
        item.link_url ?? null,
        item.lat ?? null,
        item.lng ?? null,
        item.direccion ?? null,
        item.telefono ?? null,
        item.notas ?? null,
        item.horario ?? null,
        item.recomendado ? 1 : 0,
        item.sort_order,
      );
    }
    for (const faq of FAQ) {
      insertFaq.run(faq.id, faq.pregunta, faq.respuesta, faq.sort_order);
    }
    for (const [key, value] of Object.entries(DEFAULT_CONFIG)) {
      insertConfig.run(key, value);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

seedIfEmpty();

type Row = Record<string, SQLInputValue | undefined | null>;

function asString(row: Row, key: string): string {
  return String(row[key] ?? '');
}

function asNullableString(row: Row, key: string): string | null {
  const value = row[key];
  if (value === null || value === undefined || value === '') return null;
  return String(value);
}

function asNumber(row: Row, key: string): number {
  return Number(row[key]);
}

function asNullableNumber(row: Row, key: string): number | null {
  const value = row[key];
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function asBool(row: Row, key: string): boolean {
  return Number(row[key]) === 1;
}

export interface Section {
  slug: SectionSlug;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
  published: boolean;
}

export interface GuideItem {
  id: string;
  section_slug: SectionSlug;
  titulo: string;
  descripcion: string;
  imagen_url: string | null;
  link_url: string | null;
  lat: number | null;
  lng: number | null;
  direccion: string | null;
  telefono: string | null;
  notas: string | null;
  horario: string | null;
  recomendado: boolean;
  sort_order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  pregunta: string;
  respuesta: string;
  sort_order: number;
  published: boolean;
}

export interface PublicConfig {
  brand_name: string;
  welcome_kicker: string;
  welcome_title: string;
  welcome_text: string;
  hub_kicker: string;
  hub_title: string;
  hub_text: string;
  origin_name: string;
  origin_address: string;
  origin_lat: number;
  origin_lng: number;
  origin_maps_query: string;
  site_url: string;
  instagram_url: string;
  private: boolean;
}

export interface AdminConfig extends PublicConfig {
  access_token: string;
}

function mapSection(row: Row): Section {
  return {
    slug: asString(row, 'slug') as SectionSlug,
    title: asString(row, 'title'),
    description: asString(row, 'description'),
    icon: asString(row, 'icon'),
    sort_order: asNumber(row, 'sort_order'),
    published: asBool(row, 'published'),
  };
}

function mapItem(row: Row): GuideItem {
  return {
    id: asString(row, 'id'),
    section_slug: asString(row, 'section_slug') as SectionSlug,
    titulo: asString(row, 'titulo'),
    descripcion: asString(row, 'descripcion'),
    imagen_url: asNullableString(row, 'imagen_url'),
    link_url: asNullableString(row, 'link_url'),
    lat: asNullableNumber(row, 'lat'),
    lng: asNullableNumber(row, 'lng'),
    direccion: asNullableString(row, 'direccion'),
    telefono: asNullableString(row, 'telefono'),
    notas: asNullableString(row, 'notas'),
    horario: asNullableString(row, 'horario'),
    recomendado: asBool(row, 'recomendado'),
    sort_order: asNumber(row, 'sort_order'),
    published: asBool(row, 'published'),
  };
}

function mapFaq(row: Row): FaqItem {
  return {
    id: asString(row, 'id'),
    pregunta: asString(row, 'pregunta'),
    respuesta: asString(row, 'respuesta'),
    sort_order: asNumber(row, 'sort_order'),
    published: asBool(row, 'published'),
  };
}

export function getConfigMap(): Record<string, string> {
  const rows = db.prepare('SELECT key, value FROM config').all() as { key: string; value: string }[];
  const map: Record<string, string> = {};
  for (const row of rows) map[row.key] = row.value;
  return map;
}

function configFromMap(map: Record<string, string>, includeToken: boolean): PublicConfig | AdminConfig {
  const base: PublicConfig = {
    brand_name: map.brand_name ?? DEFAULT_CONFIG.brand_name,
    welcome_kicker: map.welcome_kicker ?? '',
    welcome_title: map.welcome_title ?? '',
    welcome_text: map.welcome_text ?? '',
    hub_kicker: map.hub_kicker ?? '',
    hub_title: map.hub_title ?? '',
    hub_text: map.hub_text ?? '',
    origin_name: map.origin_name ?? '',
    origin_address: map.origin_address ?? '',
    origin_lat: Number(map.origin_lat),
    origin_lng: Number(map.origin_lng),
    origin_maps_query: map.origin_maps_query ?? '',
    site_url: map.site_url ?? '',
    instagram_url: map.instagram_url ?? '',
    private: Boolean(map.access_token),
  };
  if (!includeToken) return base;
  return { ...base, access_token: map.access_token ?? '' };
}

export function getPublicConfig(): PublicConfig {
  return configFromMap(getConfigMap(), false) as PublicConfig;
}

export function getAdminConfig(): AdminConfig {
  return configFromMap(getConfigMap(), true) as AdminConfig;
}

export function listSections(onlyPublished: boolean): Section[] {
  const sql = onlyPublished
    ? 'SELECT * FROM sections WHERE published = 1 ORDER BY sort_order ASC'
    : 'SELECT * FROM sections ORDER BY sort_order ASC';
  return (db.prepare(sql).all() as Row[]).map(mapSection);
}

export function listItems(onlyPublished: boolean): GuideItem[] {
  const sql = onlyPublished
    ? 'SELECT * FROM items WHERE published = 1 ORDER BY sort_order ASC, titulo ASC'
    : 'SELECT * FROM items ORDER BY sort_order ASC, titulo ASC';
  return (db.prepare(sql).all() as Row[]).map(mapItem);
}

export function listFaq(onlyPublished: boolean): FaqItem[] {
  const sql = onlyPublished
    ? 'SELECT * FROM faq WHERE published = 1 ORDER BY sort_order ASC'
    : 'SELECT * FROM faq ORDER BY sort_order ASC';
  return (db.prepare(sql).all() as Row[]).map(mapFaq);
}

export function isSectionSlug(value: string): value is SectionSlug {
  return (SECTION_SLUGS as readonly string[]).includes(value);
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function optionalText(value: unknown): string | null {
  const trimmed = text(value);
  return trimmed ? trimmed : null;
}

function optionalUrl(value: unknown, label: string): string | null {
  const trimmed = optionalText(value);
  if (!trimmed) return null;
  if (trimmed.startsWith('/uploads/')) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('protocol');
    }
    return trimmed;
  } catch {
    throw new HttpError(400, `${label} tiene que ser una URL http(s).`);
  }
}

function coordinate(value: unknown, label: string): number | null {
  if (value === null || value === undefined || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) {
    throw new HttpError(400, `${label} no es un número válido.`);
  }
  return parsed;
}

export interface ItemInput {
  section_slug: string;
  titulo: string;
  descripcion: string;
  imagen_url: string | null;
  link_url: string | null;
  lat: number | null;
  lng: number | null;
  direccion: string | null;
  telefono: string | null;
  notas: string | null;
  horario: string | null;
  recomendado: boolean;
  published: boolean;
}

export function parseItemInput(body: unknown, fallbackSection?: string): ItemInput {
  const source = (body ?? {}) as Record<string, unknown>;
  const section = text(source.section_slug) || fallbackSection || '';
  if (!isSectionSlug(section)) {
    throw new HttpError(400, 'La sección no es válida.');
  }
  const titulo = text(source.titulo);
  if (titulo.length < 2) {
    throw new HttpError(400, 'El título es obligatorio.');
  }
  const lat = coordinate(source.lat, 'La latitud');
  const lng = coordinate(source.lng, 'La longitud');
  if ((lat === null) !== (lng === null)) {
    throw new HttpError(400, 'Cargá latitud y longitud juntas, o dejá las dos vacías.');
  }
  if (lat !== null && (lat < -90 || lat > 90 || lng! < -180 || lng! > 180)) {
    throw new HttpError(400, 'Las coordenadas están fuera de rango.');
  }
  const horario = optionalText(source.horario);
  if (HOURS_REQUIRED.has(section) && !horario) {
    throw new HttpError(400, 'El horario es obligatorio en Dónde comer y Dónde alojarte.');
  }

  return {
    section_slug: section,
    titulo,
    descripcion: typeof source.descripcion === 'string' ? source.descripcion.trim() : '',
    imagen_url: optionalUrl(source.imagen_url, 'La imagen'),
    link_url: optionalUrl(source.link_url, 'El enlace'),
    lat,
    lng,
    direccion: optionalText(source.direccion),
    telefono: optionalText(source.telefono),
    notas: optionalText(source.notas),
    horario,
    recomendado: Boolean(source.recomendado),
    published: source.published === undefined ? true : Boolean(source.published),
  };
}

export function createItem(input: ItemInput): GuideItem {
  const id = crypto.randomUUID();
  const next = db
    .prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS n FROM items WHERE section_slug = ?')
    .get(input.section_slug) as { n: number };
  db.prepare(
    `INSERT INTO items (
      id, section_slug, titulo, descripcion, imagen_url, link_url, lat, lng,
      direccion, telefono, notas, horario, recomendado, sort_order, published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    input.section_slug,
    input.titulo,
    input.descripcion,
    input.imagen_url,
    input.link_url,
    input.lat,
    input.lng,
    input.direccion,
    input.telefono,
    input.notas,
    input.horario,
    input.recomendado ? 1 : 0,
    next.n,
    input.published ? 1 : 0,
  );
  return getItem(id)!;
}

export function getItem(id: string): GuideItem | null {
  const row = db.prepare('SELECT * FROM items WHERE id = ?').get(id) as Row | undefined;
  return row ? mapItem(row) : null;
}

export function updateItem(id: string, input: ItemInput): GuideItem {
  const current = getItem(id);
  if (!current) throw new HttpError(404, 'No encontramos ese contenido.');
  let sortOrder = current.sort_order;
  if (current.section_slug !== input.section_slug) {
    const next = db
      .prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS n FROM items WHERE section_slug = ?')
      .get(input.section_slug) as { n: number };
    sortOrder = next.n;
  }
  db.prepare(
    `UPDATE items SET
      section_slug = ?, titulo = ?, descripcion = ?, imagen_url = ?, link_url = ?,
      lat = ?, lng = ?, direccion = ?, telefono = ?, notas = ?, horario = ?,
      recomendado = ?, published = ?, sort_order = ?, updated_at = datetime('now')
     WHERE id = ?`,
  ).run(
    input.section_slug,
    input.titulo,
    input.descripcion,
    input.imagen_url,
    input.link_url,
    input.lat,
    input.lng,
    input.direccion,
    input.telefono,
    input.notas,
    input.horario,
    input.recomendado ? 1 : 0,
    input.published ? 1 : 0,
    sortOrder,
    id,
  );
  return getItem(id)!;
}

export function deleteItem(id: string) {
  const result = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (result.changes === 0) throw new HttpError(404, 'No encontramos ese contenido.');
}

export function moveItem(id: string, direction: 'up' | 'down') {
  const item = getItem(id);
  if (!item) throw new HttpError(404, 'No encontramos ese contenido.');
  const siblings = (db
    .prepare('SELECT id FROM items WHERE section_slug = ? ORDER BY sort_order ASC, titulo ASC')
    .all(item.section_slug) as { id: string }[]);
  const index = siblings.findIndex((entry) => entry.id === id);
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= siblings.length) return;
  const reordered = siblings.map((entry) => entry.id);
  const [moved] = reordered.splice(index, 1);
  reordered.splice(target, 0, moved);
  const update = db.prepare('UPDATE items SET sort_order = ? WHERE id = ?');
  db.exec('BEGIN');
  try {
    reordered.forEach((entryId, order) => update.run(order, entryId));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function updateSection(
  slug: string,
  body: unknown,
): Section {
  if (!isSectionSlug(slug)) throw new HttpError(404, 'Sección inexistente.');
  const source = (body ?? {}) as Record<string, unknown>;
  const title = text(source.title);
  if (title.length < 2) throw new HttpError(400, 'El título de la sección es obligatorio.');
  const description = typeof source.description === 'string' ? source.description.trim() : '';
  const published = source.published === undefined ? true : Boolean(source.published);
  db.prepare('UPDATE sections SET title = ?, description = ?, published = ? WHERE slug = ?').run(
    title,
    description,
    published ? 1 : 0,
    slug,
  );
  const row = db.prepare('SELECT * FROM sections WHERE slug = ?').get(slug) as Row;
  return mapSection(row);
}

export function parseFaqInput(body: unknown) {
  const source = (body ?? {}) as Record<string, unknown>;
  const pregunta = text(source.pregunta);
  const respuesta = text(source.respuesta);
  if (pregunta.length < 3) throw new HttpError(400, 'La pregunta es obligatoria.');
  if (respuesta.length < 2) throw new HttpError(400, 'La respuesta es obligatoria.');
  return {
    pregunta,
    respuesta,
    published: source.published === undefined ? true : Boolean(source.published),
  };
}

export function createFaq(input: ReturnType<typeof parseFaqInput>): FaqItem {
  const id = crypto.randomUUID();
  const next = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS n FROM faq').get() as { n: number };
  db.prepare(
    'INSERT INTO faq (id, pregunta, respuesta, sort_order, published) VALUES (?, ?, ?, ?, ?)',
  ).run(id, input.pregunta, input.respuesta, next.n, input.published ? 1 : 0);
  return mapFaq(db.prepare('SELECT * FROM faq WHERE id = ?').get(id) as Row);
}

export function updateFaq(id: string, input: ReturnType<typeof parseFaqInput>): FaqItem {
  const current = db.prepare('SELECT id FROM faq WHERE id = ?').get(id);
  if (!current) throw new HttpError(404, 'No encontramos esa pregunta.');
  db.prepare('UPDATE faq SET pregunta = ?, respuesta = ?, published = ? WHERE id = ?').run(
    input.pregunta,
    input.respuesta,
    input.published ? 1 : 0,
    id,
  );
  return mapFaq(db.prepare('SELECT * FROM faq WHERE id = ?').get(id) as Row);
}

export function deleteFaq(id: string) {
  const result = db.prepare('DELETE FROM faq WHERE id = ?').run(id);
  if (result.changes === 0) throw new HttpError(404, 'No encontramos esa pregunta.');
}

export function moveFaq(id: string, direction: 'up' | 'down') {
  const siblings = (db.prepare('SELECT id FROM faq ORDER BY sort_order ASC').all() as { id: string }[]);
  const index = siblings.findIndex((entry) => entry.id === id);
  if (index < 0) throw new HttpError(404, 'No encontramos esa pregunta.');
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= siblings.length) return;
  const reordered = siblings.map((entry) => entry.id);
  const [moved] = reordered.splice(index, 1);
  reordered.splice(target, 0, moved);
  const update = db.prepare('UPDATE faq SET sort_order = ? WHERE id = ?');
  db.exec('BEGIN');
  try {
    reordered.forEach((entryId, order) => update.run(order, entryId));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

const CONFIG_KEYS = [
  'brand_name',
  'welcome_kicker',
  'welcome_title',
  'welcome_text',
  'hub_kicker',
  'hub_title',
  'hub_text',
  'origin_name',
  'origin_address',
  'origin_lat',
  'origin_lng',
  'origin_maps_query',
  'site_url',
  'instagram_url',
] as const;

export function updateConfig(body: unknown): AdminConfig {
  const source = (body ?? {}) as Record<string, unknown>;
  const lat = coordinate(source.origin_lat, 'La latitud del punto de referencia');
  const lng = coordinate(source.origin_lng, 'La longitud del punto de referencia');
  if (lat === null || lng === null || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    throw new HttpError(400, 'El punto de referencia necesita latitud y longitud válidas.');
  }
  if (text(source.origin_name).length < 2) {
    throw new HttpError(400, 'El punto de referencia necesita un nombre.');
  }
  if (text(source.welcome_title).length < 2 || text(source.hub_title).length < 2) {
    throw new HttpError(400, 'Completá los títulos de la portada y del hub.');
  }
  const site = optionalUrl(source.site_url, 'El sitio');
  const instagram = optionalUrl(source.instagram_url, 'Instagram');
  const values: Record<string, string> = {
    brand_name: text(source.brand_name) || DEFAULT_CONFIG.brand_name,
    welcome_kicker: text(source.welcome_kicker),
    welcome_title: text(source.welcome_title),
    welcome_text: typeof source.welcome_text === 'string' ? source.welcome_text.trim() : '',
    hub_kicker: text(source.hub_kicker),
    hub_title: text(source.hub_title),
    hub_text: typeof source.hub_text === 'string' ? source.hub_text.trim() : '',
    origin_name: text(source.origin_name),
    origin_address: text(source.origin_address),
    origin_lat: String(lat),
    origin_lng: String(lng),
    origin_maps_query: text(source.origin_maps_query),
    site_url: site ?? '',
    instagram_url: instagram ?? '',
  };
  const update = db.prepare(
    'INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  );
  db.exec('BEGIN');
  try {
    for (const key of CONFIG_KEYS) update.run(key, values[key]);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return getAdminConfig();
}

export function rotateAccessToken(): string {
  const token = crypto.randomBytes(9).toString('base64url');
  db.prepare(
    'INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  ).run('access_token', token);
  return token;
}

export function clearAccessToken() {
  db.prepare(
    'INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  ).run('access_token', '');
}

export function accessTokenMatches(header: string | undefined): boolean {
  const expected = getConfigMap().access_token ?? '';
  if (!expected) return true;
  if (!header) return false;
  const left = Buffer.from(header);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

export function guideIsPrivate(): boolean {
  return Boolean(getConfigMap().access_token);
}
