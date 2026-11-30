import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, g as addAttribute, i as Fragment, r as renderComponent, u as renderTemplate } from "./server__wxUv4NK.mjs";
import { t as createAstro } from "./compiler_D21-7jnd.mjs";
import { eq } from "drizzle-orm";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_ClGwsHUa.mjs";
import { n as bouquets, t as db } from "./db_Cb0JDSJF.mjs";
import { n as DEFAULT_STATE } from "./bouquet_Bh1vCjfE.mjs";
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
