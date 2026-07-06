import { Hono } from 'hono';
import type { Env } from '../types';
import { ok, err } from '../utils/response';
import { authMiddleware } from '../middleware/auth';

const upload = new Hono<{ Bindings: Env }>();

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;

upload.put('/direct/:key{.+}', authMiddleware, async (c) => {
  if (!c.env.IMAGES) return err('R2 이미지 스토리지가 활성화되지 않았습니다. Cloudflare 대시보드에서 R2를 활성화해주세요.', 503);

  const key = c.req.param('key');
  const contentType = c.req.header('Content-Type') ?? '';
  const mimeType = contentType.split(';')[0].trim();

  if (!ALLOWED_TYPES.includes(mimeType)) return err('JPEG, PNG, WebP 이미지만 업로드 가능합니다.');

  const body = await c.req.arrayBuffer();
  if (body.byteLength > MAX_SIZE) return err('파일 크기는 5MB를 초과할 수 없습니다.');

  await c.env.IMAGES.put(key, body, { httpMetadata: { contentType: mimeType } });

  return ok({ key, message: '업로드 완료' }, 201);
});

export { upload };
