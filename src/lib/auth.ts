import { SignJWT, jwtVerify } from 'jose';
import type { AstroCookies } from 'astro';

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'floristia-dev-secret-change-in-production'
);
export const SESSION_COOKIE = 'floristia_session';

export interface SessionUser {
  id: number;
  username: string;
}

export async function signSession(user: SessionUser): Promise<string> {
  return new SignJWT({ id: user.id, username: user.username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET);
}

export async function verifySession(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    if (typeof payload.id === 'number' && typeof payload.username === 'string') {
      return { id: payload.id, username: payload.username };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getSessionUser(cookies: AstroCookies): Promise<SessionUser | null> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}
