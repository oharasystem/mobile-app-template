import type { D1Database } from '@cloudflare/workers-types';
import * as schema from '@template/db';
import type { Item } from '@template/shared';
import { desc, eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/d1';

export interface ItemRepository {
  list(): Promise<Item[]>;
  create(title: string): Promise<Item>;
  remove(id: string): Promise<boolean>;
}

/**
 * Create a Cloudflare D1-backed ItemRepository using Drizzle ORM.
 */
export function createD1ItemRepository(d1: D1Database): ItemRepository {
  const db = drizzle(d1, { schema });

  return {
    async list() {
      return db.select().from(schema.items).orderBy(desc(schema.items.createdAt));
    },
    async create(title: string) {
      const item: Item = {
        id: crypto.randomUUID(),
        title,
        done: false,
        createdAt: new Date().toISOString(),
      };
      await db.insert(schema.items).values(item);
      return item;
    },
    async remove(id: string) {
      const deleted = await db
        .delete(schema.items)
        .where(eq(schema.items.id, id))
        .returning({ id: schema.items.id });
      return deleted.length > 0;
    },
  };
}

/**
 * Create an in-memory ItemRepository for isolated unit tests.
 */
export function createInMemoryItemRepository(initial: Item[] = []): ItemRepository {
  const store = [...initial];

  return {
    async list() {
      return [...store].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async create(title: string) {
      const item: Item = {
        id: crypto.randomUUID(),
        title,
        done: false,
        createdAt: new Date().toISOString(),
      };
      store.push(item);
      return item;
    },
    async remove(id: string) {
      const idx = store.findIndex((item) => item.id === id);
      if (idx === -1) {
        return false;
      }
      store.splice(idx, 1);
      return true;
    },
  };
}
