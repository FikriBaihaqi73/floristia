import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, r as renderComponent, u as renderTemplate } from "./server__wxUv4NK.mjs";
import "./compiler_D21-7jnd.mjs";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_ClGwsHUa.mjs";
// src/pages/view.astro
var view_exports = /* @__PURE__ */ __exportAll({
	default: () => $$View,
	file: () => $$file,
	url: () => $$url
});
var $$View = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Ada Buket Bunga Spesial Untukmu 💐 — Floristia",
		"data-astro-cid-aosjsfws": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="reveal-page" data-astro-cid-aosjsfws><!-- Envelope / Cover Screen --><div id="cover-screen" class="cover-screen" data-astro-cid-aosjsfws><div class="cover-card" data-astro-cid-aosjsfws><div class="cover-icon" data-astro-cid-aosjsfws>💌</div><p class="cover-eyebrow" data-astro-cid-aosjsfws>Kiriman Spesial</p><h1 class="cover-title font-serif" data-astro-cid-aosjsfws>Untuk <span id="cover-to" data-astro-cid-aosjsfws>Kamu</span></h1><p class="cover-sub" data-astro-cid-aosjsfws>Seseorang telah merangkai buket bunga khusus untukmu.</p><button id="btn-open-gift" type="button" class="btn-open" data-astro-cid-aosjsfws>Buka Buket &amp; Kartu 💐</button></div></div><!-- Revealed Bouquet & Card --><main id="reveal-content" class="reveal-content hidden" data-astro-cid-aosjsfws><div class="reveal-grid" data-astro-cid-aosjsfws><div class="bouquet-display" data-astro-cid-aosjsfws><div id="view-bouquet-svg" class="bouquet-float" data-astro-cid-aosjsfws></div></div><div class="card-display-wrap" data-astro-cid-aosjsfws><article id="view-card" class="greeting-card" data-astro-cid-aosjsfws><div class="card-ornament" data-astro-cid-aosjsfws>✿</div><p class="card-to" data-astro-cid-aosjsfws>Untuk <strong id="view-to" data-astro-cid-aosjsfws>Kamu</strong>,</p><p id="view-message" class="card-message" data-astro-cid-aosjsfws></p><div class="card-from" data-astro-cid-aosjsfws><span data-astro-cid-aosjsfws>Dengan hangat,</span><strong id="view-from" class="font-hand" data-astro-cid-aosjsfws>Seseorang</strong></div></article><div class="reveal-footer" data-astro-cid-aosjsfws><a href="/studio" class="btn-create-own" data-astro-cid-aosjsfws>✨ Buat Buketmu Sendiri</a></div></div></div></main></div>` })}${renderScript($$result, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/view.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/view.astro", void 0);
var $$file = "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/view.astro";
var $$url = "/view";
// \0virtual:astro:page:src/pages/view@_@astro
var page = () => view_exports;
export { page };
