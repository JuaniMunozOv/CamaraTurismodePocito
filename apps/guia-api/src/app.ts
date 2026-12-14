import crypto from 'node:crypto';
import path from 'node:path';
import cors from 'cors';
import express, { type ErrorRequestHandler, type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import {
  assertLoginAllowed,
  clearLoginFailures,
  login,
  logout,
  recordLoginFailure,
  requireAdmin,
} from './auth.js';
import { config } from './config.js';
import {
  accessTokenMatches,
  clearAccessToken,
  createFaq,
  createItem,
  deleteFaq,
  deleteItem,
  getAdminConfig,
  getPublicConfig,
  guideIsPrivate,
  listFaq,
  listItems,
  listSections,
  moveFaq,
  moveItem,
  parseFaqInput,
  parseItemInput,
  rotateAccessToken,
  updateConfig,
  updateFaq,
  updateItem,
  updateSection,
} from './db.js';
import { HttpError } from './errors.js';

const upload = multer({
  storage: multer.diskStorage({
    destination: config.uploadsDir,
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const allowed = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
      cb(null, `${crypto.randomUUID()}${allowed.has(ext) ? ext : '.jpg'}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) {
      cb(new HttpError(400, 'Solo se pueden subir imágenes JPG, PNG, WEBP o GIF.'));
      return;
    }
    cb(null, true);
  },
});

function asyncRoute(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void> | void,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(config.uploadsDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get(
  '/api/guide',
  asyncRoute((req, res) => {
    if (!accessTokenMatches(req.get('x-guia-acceso'))) {
      throw new HttpError(401, 'Esta guía es privada. Entrá con el enlace que te compartieron.', 'PRIVATE');
    }
    res.json({
      config: getPublicConfig(),
      sections: listSections(true),
      items: listItems(true),
      faq: listFaq(true),
      private: guideIsPrivate(),
    });
  }),
);

const admin = express.Router();

admin.post(
  '/login',
  asyncRoute((req, res) => {
    const ip = req.ip ?? 'local';
    assertLoginAllowed(ip);
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    try {
      const token = login(username, password);
      clearLoginFailures(ip);
      res.json({ token });
    } catch (error) {
      if (error instanceof HttpError && error.code === 'AUTH') {
        recordLoginFailure(ip);
      }
      throw error;
    }
  }),
);

admin.use(requireAdmin);

admin.post(
  '/logout',
  asyncRoute((req, res) => {
    const header = req.get('authorization') ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    logout(token);
    res.json({ ok: true });
  }),
);

admin.get(
  '/bootstrap',
  asyncRoute((_req, res) => {
    res.json({
      config: getAdminConfig(),
      sections: listSections(false),
      items: listItems(false),
      faq: listFaq(false),
    });
  }),
);

admin.post(
  '/items',
  asyncRoute((req, res) => {
    const item = createItem(parseItemInput(req.body));
    res.status(201).json({ item });
  }),
);

admin.put(
  '/items/:id',
  asyncRoute((req, res) => {
    const item = updateItem(req.params.id, parseItemInput(req.body));
    res.json({ item });
  }),
);

admin.delete(
  '/items/:id',
  asyncRoute((req, res) => {
    deleteItem(req.params.id);
    res.json({ ok: true });
  }),
);

admin.post(
  '/items/:id/move',
  asyncRoute((req, res) => {
    const direction = req.body?.direction === 'down' ? 'down' : 'up';
    moveItem(req.params.id, direction);
    res.json({ ok: true });
  }),
);

admin.put(
  '/sections/:slug',
  asyncRoute((req, res) => {
    res.json({ section: updateSection(req.params.slug, req.body) });
  }),
);

admin.post(
  '/faq',
  asyncRoute((req, res) => {
    res.status(201).json({ faq: createFaq(parseFaqInput(req.body)) });
  }),
);

admin.put(
  '/faq/:id',
  asyncRoute((req, res) => {
    res.json({ faq: updateFaq(req.params.id, parseFaqInput(req.body)) });
  }),
);

admin.delete(
  '/faq/:id',
  asyncRoute((req, res) => {
    deleteFaq(req.params.id);
    res.json({ ok: true });
  }),
);

admin.post(
  '/faq/:id/move',
  asyncRoute((req, res) => {
    const direction = req.body?.direction === 'down' ? 'down' : 'up';
    moveFaq(req.params.id, direction);
    res.json({ ok: true });
  }),
);

admin.put(
  '/config',
  asyncRoute((req, res) => {
    res.json({ config: updateConfig(req.body) });
  }),
);

admin.post(
  '/access/rotate',
  asyncRoute((_req, res) => {
    const access_token = rotateAccessToken();
    res.json({ access_token });
  }),
);

admin.post(
  '/access/clear',
  asyncRoute((_req, res) => {
    clearAccessToken();
    res.json({ access_token: '' });
  }),
);

admin.post('/uploads', (req, res, next) => {
  upload.single('file')(req, res, (error) => {
    if (error) {
      next(error);
      return;
    }
    if (!req.file) {
      next(new HttpError(400, 'Elegí una imagen.'));
      return;
    }
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

app.use('/api/admin', admin);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'No encontrado' });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message, code: error.code });
    return;
  }
  if (error instanceof multer.MulterError) {
    res.status(400).json({ error: 'La imagen no pudo subirse. Usá JPG, PNG o WEBP de hasta 5 MB.' });
    return;
  }
  console.error(error);
  res.status(500).json({ error: 'Error interno del servidor.' });
};

app.use(errorHandler);

if (config.serveStatic) {
  app.use(express.static(config.staticDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(config.staticDir, 'index.html'));
  });
}
