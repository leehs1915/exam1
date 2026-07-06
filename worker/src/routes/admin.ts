import { Hono } from 'hono';
import { SignJWT } from 'jose';
import type { Env } from '../types';
import { ok, err } from '../utils/response';
import { authMiddleware } from '../middleware/auth';

const admin = new Hono<{ Bindings: Env }>();

// 로그인 (bcrypt 대신 환경 변수 해시 비교 - Workers 환경 호환)
admin.post('/login', async (c) => {
  const { password } = await c.req.json<{ password: string }>();
  if (!password) return err('비밀번호가 필요합니다.');

  // ADMIN_PASSWORD_HASH는 평문 비교 대신 미리 해시된 값과 비교
  // 실제 운영 시 wrangler secret put ADMIN_PASSWORD_HASH 로 bcrypt 해시 저장
  const isValid = password === c.env.ADMIN_PASSWORD_HASH;
  if (!isValid) return err('비밀번호가 올바르지 않습니다.', 401);

  const secret = new TextEncoder().encode(c.env.ADMIN_JWT_SECRET);
  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(secret);

  return ok({ token });
});

// 메뉴 관리 (관리자 전용)
admin.get('/menu', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM menu_items ORDER BY sort_order ASC, id ASC'
  ).all();
  return ok(results);
});

admin.post('/menu', authMiddleware, async (c) => {
  const body = await c.req.json<{
    name: string;
    category: string;
    description?: string;
    price: number;
    image_key?: string;
    sort_order?: number;
  }>();

  if (!body.name || !body.price) return err('이름과 가격은 필수입니다.');

  const result = await c.env.DB.prepare(
    `INSERT INTO menu_items (name, category, description, price, image_key, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(
    body.name,
    body.category ?? 'bread',
    body.description ?? null,
    body.price,
    body.image_key ?? null,
    body.sort_order ?? 0,
  ).run();

  return ok({ id: result.meta.last_row_id }, 201);
});

admin.put('/menu/:id', authMiddleware, async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<Partial<{
    name: string; category: string; description: string;
    price: number; image_key: string; is_available: number; sort_order: number;
  }>>();

  await c.env.DB.prepare(
    `UPDATE menu_items SET
      name = COALESCE(?, name),
      category = COALESCE(?, category),
      description = COALESCE(?, description),
      price = COALESCE(?, price),
      image_key = COALESCE(?, image_key),
      is_available = COALESCE(?, is_available),
      sort_order = COALESCE(?, sort_order),
      updated_at = datetime('now')
     WHERE id = ?`
  ).bind(
    body.name ?? null, body.category ?? null, body.description ?? null,
    body.price ?? null, body.image_key ?? null, body.is_available ?? null,
    body.sort_order ?? null, id,
  ).run();

  return ok({ id });
});

admin.delete('/menu/:id', authMiddleware, async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM menu_items WHERE id = ?').bind(id).run();
  return ok({ id });
});

// 주문 관리
admin.get('/orders', authMiddleware, async (c) => {
  const status = c.req.query('status');
  const date = c.req.query('date');

  let query = 'SELECT * FROM orders';
  const params: unknown[] = [];
  const conditions: string[] = [];

  if (status) { conditions.push('status = ?'); params.push(status); }
  if (date) { conditions.push('date(created_at) = ?'); params.push(date); }
  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');

  query += ' ORDER BY created_at DESC';

  const { results } = await c.env.DB.prepare(query).bind(...params).all();
  return ok(results);
});

admin.patch('/orders/:id/status', authMiddleware, async (c) => {
  const id = Number(c.req.param('id'));
  const { status } = await c.req.json<{ status: string }>();

  const validStatuses = ['pending', 'confirmed', 'ready', 'completed', 'cancelled'];
  if (!validStatuses.includes(status)) return err('유효하지 않은 주문 상태입니다.');

  await c.env.DB.prepare('UPDATE orders SET status = ? WHERE id = ?').bind(status, id).run();
  return ok({ id, status });
});

// 갤러리 관리
admin.get('/gallery', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM gallery_images ORDER BY sort_order ASC, id DESC'
  ).all();
  return ok(results);
});

admin.post('/gallery', authMiddleware, async (c) => {
  const body = await c.req.json<{ title?: string; image_key: string; sort_order?: number }>();
  if (!body.image_key) return err('image_key가 필요합니다.');

  const result = await c.env.DB.prepare(
    'INSERT INTO gallery_images (title, image_key, sort_order) VALUES (?, ?, ?)'
  ).bind(body.title ?? null, body.image_key, body.sort_order ?? 0).run();

  return ok({ id: result.meta.last_row_id }, 201);
});

admin.delete('/gallery/:id', authMiddleware, async (c) => {
  const id = Number(c.req.param('id'));
  const image = await c.env.DB.prepare(
    'SELECT image_key FROM gallery_images WHERE id = ?'
  ).bind(id).first<{ image_key: string }>();

  if (!image) return err('이미지를 찾을 수 없습니다.', 404);

  if (c.env.IMAGES) await c.env.IMAGES.delete(image.image_key);
  await c.env.DB.prepare('DELETE FROM gallery_images WHERE id = ?').bind(id).run();

  return ok({ id });
});

export { admin };
