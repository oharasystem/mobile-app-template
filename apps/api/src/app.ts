import type { D1Database } from '@cloudflare/workers-types';
import { zValidator } from '@hono/zod-validator';
import { APP_CONFIG, createItemSchema } from '@template/shared';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { createD1ItemRepository, type ItemRepository } from './repository';

export type Bindings = {
  DB: D1Database;
  CORS_ORIGIN?: string;
};

/**
 * Build the Hono application with chained routes for end-to-end RPC typing.
 */
export function createApp(repoOverride?: ItemRepository) {
  const app = new Hono<{ Bindings: Bindings }>();

  app.use('*', cors());

  const getRepo = (bindings?: Bindings): ItemRepository => {
    if (repoOverride) {
      return repoOverride;
    }
    if (!bindings?.DB) {
      throw new Error('D1 binding "DB" is not configured.');
    }
    return createD1ItemRepository(bindings.DB);
  };

  return app
    .get('/health', (c) =>
      c.json({
        status: 'ok' as const,
        app: APP_CONFIG.slug,
        timestamp: new Date().toISOString(),
      }),
    )
    .get('/api/items', async (c) => {
      const items = await getRepo(c.env).list();
      return c.json({ items });
    })
    .post('/api/items', zValidator('json', createItemSchema), async (c) => {
      const { title } = c.req.valid('json');
      const item = await getRepo(c.env).create(title);
      return c.json({ item }, 201);
    })
    .delete('/api/items/:id', async (c) => {
      const id = c.req.param('id');
      const deleted = await getRepo(c.env).remove(id);
      if (!deleted) {
        return c.json({ error: 'Not found' as const }, 404);
      }
      return c.json({ deleted: true as const, id });
    });
}

export type AppType = ReturnType<typeof createApp>;
