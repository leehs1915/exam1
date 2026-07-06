import type { MiddlewareHandler } from 'hono';
import type { Env } from '../types';

export const corsMiddleware: MiddlewareHandler<{ Bindings: Env }> = async (c, next) => {
  const origin = c.req.header('Origin') ?? '';
  const allowed = c.env.ALLOWED_ORIGINS?.split(',').map(o => o.trim()) ?? [];

  const isAllowed = allowed.includes(origin) || allowed.includes('*');
  const corsOrigin = isAllowed ? origin : allowed[0] ?? '';

  if (c.req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  await next();

  c.res.headers.set('Access-Control-Allow-Origin', corsOrigin);
  c.res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
};
