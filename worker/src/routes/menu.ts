import { Hono } from 'hono';
import type { Env } from '../types';
import { ok, err } from '../utils/response';

const menu = new Hono<{ Bindings: Env }>();

menu.get('/', async (c) => {
  const category = c.req.query('category');
  let query = 'SELECT * FROM menu_items WHERE is_available = 1';
  const params: unknown[] = [];

  if (category && ['bread', 'seasonal', 'gift'].includes(category)) {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY sort_order ASC, id ASC';

  const { results } = await c.env.DB.prepare(query).bind(...params).all();
  return ok(results);
});

menu.get('/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const item = await c.env.DB.prepare(
    'SELECT * FROM menu_items WHERE id = ? AND is_available = 1'
  ).bind(id).first();

  if (!item) return err('메뉴를 찾을 수 없습니다.', 404);
  return ok(item);
});

export { menu };
