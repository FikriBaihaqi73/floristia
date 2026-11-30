import type { APIRoute } from 'astro';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { db } from '../../../db';
import { users } from '../../../db/schema';
import { SESSION_COOKIE, signSession } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const username = typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!username || !password) {
      return new Response(
        JSON.stringify({ error: 'Username dan password wajib diisi.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const rows = await db.select().from(users).where(eq(users.username, username));
    if (rows.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Username atau password salah.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return new Response(
        JSON.stringify({ error: 'Username atau password salah.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const token = await signSession({ id: user.id, username: user.username });
    cookies.set(SESSION_COOKIE, token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });

    return new Response(
      JSON.stringify({ user: { id: user.id, username: user.username } }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Login error:', err);
    return new Response(
      JSON.stringify({ error: 'Gagal login. Pastikan database sudah terhubung.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
