import { jwtVerify } from 'jose';
import type { MiddlewareHandler } from 'hono';
import type { Env } from '../types';
import { err } from '../utils/response';

export const authMiddleware: MiddlewareHandler<{ Bindings: Env }> = async (c, next) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return err('인증 토큰이 필요합니다.', 401);
  }

  const token = authHeader.slice(7);
  try {
    const secret = new TextEncoder().encode(c.env.ADMIN_JWT_SECRET);
    await jwtVerify(token, secret);
    await next();
  } catch {
    return err('유효하지 않거나 만료된 토큰입니다.', 401);
  }
};
