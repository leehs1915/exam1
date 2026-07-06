import { Hono } from 'hono';
import type { Env } from '../types';
import { ok, err } from '../utils/response';

const gallery = new Hono<{ Bindings: Env }>();

gallery.get('/', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM gallery_images WHERE is_visible = 1 ORDER BY sort_order ASC, id DESC'
  ).all();
  return ok(results);
});

// 공개 등록 — 제목 + 이미지 URL
gallery.post('/', async (c) => {
  const body = await c.req.json<{ title?: string; image_url: string }>();

  if (!body.image_url?.trim()) return err('이미지 경로(URL)를 입력해주세요.');

  const url = body.image_url.trim();
  const isHttp = url.startsWith('http://') || url.startsWith('https://');
  if (!isHttp) return err('http:// 또는 https:// 로 시작하는 URL을 입력해주세요.');

  const result = await c.env.DB.prepare(
    'INSERT INTO gallery_images (title, image_key, sort_order) VALUES (?, ?, 0)'
  ).bind(body.title?.trim() || null, url).run();

  return ok({ id: result.meta.last_row_id }, 201);
});

// R2 이미지 서빙
gallery.get('/image/:key{.+}', async (c) => {
  if (!c.env.IMAGES) return err('이미지 스토리지가 설정되지 않았습니다.', 503);

  const key = c.req.param('key');
  const obj = await c.env.IMAGES.get(key);

  if (!obj) return err('이미지를 찾을 수 없습니다.', 404);

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Cache-Control', 'public, max-age=31536000');

  return new Response(obj.body, { headers });
});

export { gallery };
