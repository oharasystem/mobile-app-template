import { describe, expect, it } from 'vitest';
import { createApp } from './app';
import { createInMemoryItemRepository } from './repository';

describe('@template/api', () => {
  it('returns ok on GET /health', async () => {
    const app = createApp(createInMemoryItemRepository());
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string; app: string; timestamp: string };
    expect(body.status).toBe('ok');
    expect(body.app).toBe('template-app');
    expect(typeof body.timestamp).toBe('string');
  });

  it('lists, creates, validates, and deletes items', async () => {
    const app = createApp(createInMemoryItemRepository());

    const emptyRes = await app.request('/api/items');
    expect(emptyRes.status).toBe(200);
    expect(await emptyRes.json()).toEqual({ items: [] });

    const badRes = await app.request('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '   ' }),
    });
    expect(badRes.status).toBe(400);

    const createRes = await app.request('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'First sample item' }),
    });
    expect(createRes.status).toBe(201);
    const created = (await createRes.json()) as { item: { id: string; title: string } };
    expect(created.item.title).toBe('First sample item');

    const listRes = await app.request('/api/items');
    const listed = (await listRes.json()) as { items: Array<{ id: string }> };
    expect(listed.items).toHaveLength(1);

    const deleteRes = await app.request(`/api/items/${created.item.id}`, {
      method: 'DELETE',
    });
    expect(deleteRes.status).toBe(200);
    expect(await deleteRes.json()).toEqual({ deleted: true, id: created.item.id });

    const missingRes = await app.request('/api/items/nonexistent', {
      method: 'DELETE',
    });
    expect(missingRes.status).toBe(404);
  });
});
