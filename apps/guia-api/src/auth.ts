import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { config } from './config.js';
import { db } from './db.js';
import { HttpError } from './errors.js';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attempts = new Map<string, { count: number; reset: number }>();

function sameSecret(input: string, expected: string): boolean {
  const left = Buffer.from(input);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

export function assertLoginAllowed(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.reset < now) {
    attempts.set(ip, { count: 0, reset: now + WINDOW_MS });
    return;
  }
  if (current.count >= MAX_ATTEMPTS) {
    throw new HttpError(429, 'Demasiados intentos. Esperá unos minutos y volvé a probar.');
  }
}

export function recordLoginFailure(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip) ?? { count: 0, reset: now + WINDOW_MS };
  current.count += 1;
  attempts.set(ip, current);
}

export function clearLoginFailures(ip: string) {
  attempts.delete(ip);
}

export function login(username: string, password: string): string {
  const userOk = sameSecret(username, config.adminUser);
  const passOk = sameSecret(password, config.adminPassword);
  if (!userOk || !passOk) {
    throw new HttpError(401, 'Usuario o contraseña incorrectos.', 'AUTH');
  }
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare("INSERT INTO admin_sessions (token, expires_at) VALUES (?, datetime('now', '+7 days'))").run(
    token,
  );
  return token;
}

export function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  const header = req.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    next(new HttpError(401, 'Tenés que iniciar sesión.', 'AUTH'));
    return;
  }
  db.prepare("DELETE FROM admin_sessions WHERE expires_at <= datetime('now')").run();
  const session = db.prepare('SELECT token FROM admin_sessions WHERE token = ?').get(token);
  if (!session) {
    next(new HttpError(401, 'La sesión venció. Volvé a entrar.', 'AUTH'));
    return;
  }
  next();
}

export function logout(token: string) {
  db.prepare('DELETE FROM admin_sessions WHERE token = ?').run(token);
}
