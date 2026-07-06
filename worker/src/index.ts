import { Hono } from 'hono';
import type { Env } from './types';
import { corsMiddleware } from './middleware/cors';
import { menu } from './routes/menu';
import { gallery } from './routes/gallery';
import { orders } from './routes/orders';
import { upload } from './routes/upload';
import { admin } from './routes/admin';

const app = new Hono<{ Bindings: Env }>();

app.use('*', corsMiddleware);

app.route('/api/menu', menu);
app.route('/api/gallery', gallery);
app.route('/api/orders', orders);
app.route('/api/upload', upload);
app.route('/api/admin', admin);

app.notFound((c) => c.json({ success: false, error: '요청한 경로를 찾을 수 없습니다.' }, 404));
app.onError((e, c) => {
  console.error(e);
  return c.json({ success: false, error: '서버 오류가 발생했습니다.' }, 500);
});

export default app;
