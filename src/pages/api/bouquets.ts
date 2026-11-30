import type { APIRoute } from 'astro';
import { eq } from 'drizzle-orm';
import { db } from '../../db';
import { bouquets } from '../../db/schema';
import type { BouquetState } from '../../lib/bouquet';

function randomSlug(len = 6): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const data = body?.data as BouquetState | undefined;
    let slug = typeof body?.slug === 'string' ? body.slug.trim().toLowerCase() : '';

    if (!data || !Array.isArray(data.flowers) || data.flowers.length === 0) {
      return new Response(JSON.stringify({ error: 'Buket minimal harus memiliki 1 bunga.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (slug) {
      slug = slug.replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
      if (slug.length < 3 || slug.length > 40) {
        return new Response(
          JSON.stringify({ error: 'Custom link harus 3–40 karakter (huruf, angka, atau -).' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      const existing = await db.select({ id: bouquets.id }).from(bouquets).where(eq(bouquets.slug, slug));
      if (existing.length > 0) {
        return new Response(
          JSON.stringify({ error: `Link "${slug}" sudah dipakai. Coba nama lain ya!` }),
          { status: 409, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } else {
      slug = randomSlug(6);
    }

    await db.insert(bouquets).values({ slug, data });

    return new Response(JSON.stringify({ slug, url: `/v/${slug}` }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('POST /api/bouquets error:', err);
    return new Response(
      JSON.stringify({ error: 'Gagal menyimpan buket ke database.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('slug')?.trim().toLowerCase();
  if (!slug) {
    return new Response(JSON.stringify({ error: 'Slug diperlukan.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const rows = await db.select().from(bouquets).where(eq(bouquets.slug, slug));
    if (rows.length === 0) {
      return new Response(JSON.stringify({ error: 'Buket tidak ditemukan.' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ slug: rows[0].slug, data: rows[0].data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('GET /api/bouquets error:', err);
    return new Response(JSON.stringify({ error: 'Gagal mengambil data buket.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
