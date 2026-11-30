import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { eq } from "drizzle-orm";
import { n as bouquets, t as db } from "./db_Cb0JDSJF.mjs";
// src/pages/api/bouquets.ts
var bouquets_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
function randomSlug(len = 6) {
	const chars = "abcdefghjkmnpqrstuvwxyz23456789";
	let out = "";
	for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * 31)];
	return out;
}
var POST = async ({ request }) => {
	try {
		const body = await request.json();
		const data = body?.data;
		let slug = typeof body?.slug === "string" ? body.slug.trim().toLowerCase() : "";
		if (!data || !Array.isArray(data.flowers) || data.flowers.length === 0) return new Response(JSON.stringify({ error: "Buket minimal harus memiliki 1 bunga." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		if (slug) {
			slug = slug.replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
			if (slug.length < 3 || slug.length > 40) return new Response(JSON.stringify({ error: "Custom link harus 3–40 karakter (huruf, angka, atau -)." }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
			if ((await db.select({ id: bouquets.id }).from(bouquets).where(eq(bouquets.slug, slug))).length > 0) return new Response(JSON.stringify({ error: `Link "${slug}" sudah dipakai. Coba nama lain ya!` }), {
				status: 409,
				headers: { "Content-Type": "application/json" }
			});
		} else slug = randomSlug(6);
		await db.insert(bouquets).values({
			slug,
			data
		});
		return new Response(JSON.stringify({
			slug,
			url: `/v/${slug}`
		}), {
			status: 201,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		console.error("POST /api/bouquets error:", err);
		return new Response(JSON.stringify({ error: "Gagal menyimpan buket ke database." }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
var GET = async ({ url }) => {
	const slug = url.searchParams.get("slug")?.trim().toLowerCase();
	if (!slug) return new Response(JSON.stringify({ error: "Slug diperlukan." }), {
		status: 400,
		headers: { "Content-Type": "application/json" }
	});
	try {
		const rows = await db.select().from(bouquets).where(eq(bouquets.slug, slug));
		if (rows.length === 0) return new Response(JSON.stringify({ error: "Buket tidak ditemukan." }), {
			status: 404,
			headers: { "Content-Type": "application/json" }
		});
		return new Response(JSON.stringify({
			slug: rows[0].slug,
			data: rows[0].data
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		console.error("GET /api/bouquets error:", err);
		return new Response(JSON.stringify({ error: "Gagal mengambil data buket." }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/bouquets@_@ts
var page = () => bouquets_exports;
export { page };
