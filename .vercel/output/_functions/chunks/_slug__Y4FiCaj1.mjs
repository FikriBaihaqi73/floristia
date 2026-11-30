import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, g as addAttribute, i as Fragment, r as renderComponent, u as renderTemplate } from "./server_NBe8hnSm.mjs";
import { t as createAstro } from "./compiler_CF4Fkgyl.mjs";
import { eq } from "drizzle-orm";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_Ckw74h4w.mjs";
import { n as bouquets, t as db } from "./db_Cb0JDSJF.mjs";
// src/lib/bouquet.ts
var PRESET_SLOTS = [
	{
		x: 200,
		y: 122,
		r: 0,
		s: .96
	},
	{
		x: 156,
		y: 132,
		r: -16,
		s: .92
	},
	{
		x: 244,
		y: 132,
		r: 16,
		s: .92
	},
	{
		x: 118,
		y: 158,
		r: -28,
		s: .88
	},
	{
		x: 282,
		y: 158,
		r: 28,
		s: .88
	},
	{
		x: 174,
		y: 158,
		r: -8,
		s: 1
	},
	{
		x: 226,
		y: 158,
		r: 8,
		s: 1
	},
	{
		x: 134,
		y: 186,
		r: -22,
		s: .95
	},
	{
		x: 266,
		y: 186,
		r: 22,
		s: .95
	},
	{
		x: 200,
		y: 182,
		r: 0,
		s: 1.04
	},
	{
		x: 160,
		y: 206,
		r: -12,
		s: .98
	},
	{
		x: 240,
		y: 206,
		r: 12,
		s: .98
	},
	{
		x: 200,
		y: 222,
		r: 0,
		s: 1.02
	},
	{
		x: 112,
		y: 210,
		r: -32,
		s: .86
	},
	{
		x: 288,
		y: 210,
		r: 32,
		s: .86
	},
	{
		x: 138,
		y: 116,
		r: -20,
		s: .84
	},
	{
		x: 262,
		y: 116,
		r: 20,
		s: .84
	},
	{
		x: 174,
		y: 242,
		r: -10,
		s: .9
	},
	{
		x: 226,
		y: 242,
		r: 10,
		s: .9
	}
];
function createPlacedFlower(id, index) {
	const slot = PRESET_SLOTS[index % PRESET_SLOTS.length];
	const jitterX = index >= PRESET_SLOTS.length ? index * 19 % 36 - 18 : 0;
	const jitterY = index >= PRESET_SLOTS.length ? index * 13 % 28 - 14 : 0;
	return {
		id,
		x: Math.round(slot.x + jitterX),
		y: Math.round(slot.y + jitterY),
		s: slot.s,
		r: slot.r
	};
}
var DEFAULT_STATE = {
	flowers: [
		"rose-red",
		"rose-pink",
		"rose-red",
		"babys-breath",
		"tulip-yellow",
		"rose-pink",
		"rose-red",
		"babys-breath",
		"lily-white",
		"rose-pink",
		"tulip-yellow",
		"rose-red",
		"babys-breath",
		"lavender",
		"rose-pink"
	].map((id, i) => createPlacedFlower(id, i)),
	wrap: "kraft",
	ribbon: "crimson",
	to: "Kamu yang Spesial",
	from: "Seseorang",
	message: "Semoga hari-harimu selalu seindah dan seharum bunga-bunga ini. Terima kasih sudah selalu ada!",
	cardTheme: "romantic"
};
// src/pages/v/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	let bouquetData = null;
	if (slug) try {
		const rows = await db.select().from(bouquets).where(eq(bouquets.slug, slug));
		if (rows.length > 0) bouquetData = rows[0].data;
	} catch (err) {
		console.error("Error loading bouquet:", err);
	}
	const initialData = bouquetData || DEFAULT_STATE;
	const notFound = !bouquetData;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": `Untuk ${initialData.to || "Kamu"} 💐 — Floristia`,
		"data-astro-cid-wovxlfks": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="reveal-page" data-astro-cid-wovxlfks>${notFound ? renderTemplate`<div class="cover-screen" data-astro-cid-wovxlfks><div class="cover-card" data-astro-cid-wovxlfks><div class="cover-icon" data-astro-cid-wovxlfks>🥀</div><h1 class="cover-title font-serif" data-astro-cid-wovxlfks>Buket Tidak Ditemukan</h1><p class="cover-sub" data-astro-cid-wovxlfks>Link buket ini tidak tersedia atau sudah dihapus.</p><a href="/studio" class="btn-open" style="display:inline-block;text-decoration:none;" data-astro-cid-wovxlfks>Buat Buket Baru 💐</a></div></div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div id="cover-screen" class="cover-screen" data-astro-cid-wovxlfks><div class="cover-card" data-astro-cid-wovxlfks><div class="cover-icon" data-astro-cid-wovxlfks>💌</div><p class="cover-eyebrow" data-astro-cid-wovxlfks>Kiriman Spesial</p><h1 class="cover-title font-serif" data-astro-cid-wovxlfks>Untuk <span data-astro-cid-wovxlfks>${initialData.to || "Kamu"}</span></h1><p class="cover-sub" data-astro-cid-wovxlfks>Seseorang telah merangkai buket bunga khusus untukmu.</p><button id="btn-open-gift" type="button" class="btn-open" data-astro-cid-wovxlfks>Buka Buket &amp; Kartu 💐</button></div></div><main id="reveal-content" class="reveal-content hidden"${addAttribute(JSON.stringify(initialData), "data-bouquet")} data-astro-cid-wovxlfks><div class="reveal-grid" data-astro-cid-wovxlfks><div class="bouquet-display" data-astro-cid-wovxlfks><div id="view-bouquet-svg" class="bouquet-float" data-astro-cid-wovxlfks></div></div><div class="card-display-wrap" data-astro-cid-wovxlfks><article id="view-card" class="greeting-card" data-astro-cid-wovxlfks><div class="card-ornament" data-astro-cid-wovxlfks>✿</div><p class="card-to" data-astro-cid-wovxlfks>Untuk <strong data-astro-cid-wovxlfks>${initialData.to || "Kamu"}</strong>,</p><p class="card-message" data-astro-cid-wovxlfks>${initialData.message || ""}</p><div class="card-from" data-astro-cid-wovxlfks><span data-astro-cid-wovxlfks>Dengan hangat,</span><strong class="font-hand" data-astro-cid-wovxlfks>${initialData.from || "Seseorang"}</strong></div></article><div class="reveal-footer" data-astro-cid-wovxlfks><a href="/studio" class="btn-create-own" data-astro-cid-wovxlfks>✨ Buat Buketmu Sendiri</a></div></div></div></main>` })}`}</div>` })}${renderScript($$result, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/v/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/v/[slug].astro", void 0);
var $$file = "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/v/[slug].astro";
var $$url = "/v/[slug]";
// \0virtual:astro:page:src/pages/v/[slug]@_@astro
var page = () => _slug__exports;
export { page };
