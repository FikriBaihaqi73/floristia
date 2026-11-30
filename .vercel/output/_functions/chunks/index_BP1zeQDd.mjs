import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, r as renderComponent, u as renderTemplate, v as unescapeHTML } from "./server__wxUv4NK.mjs";
import "./compiler_D21-7jnd.mjs";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_ClGwsHUa.mjs";
import { a as WRAPS, i as RIBBONS, o as createPlacedFlower } from "./bouquet_Bh1vCjfE.mjs";
// src/lib/bouquet-svg.ts
function drawRealisticFlower(id) {
	const cfg = {
		"rose-red": {
			w: 72,
			h: 72,
			y: -36
		},
		"rose-pink": {
			w: 72,
			h: 72,
			y: -36
		},
		"tulip-yellow": {
			w: 66,
			h: 82,
			y: -44
		},
		"sunflower": {
			w: 78,
			h: 78,
			y: -39
		},
		"lily-white": {
			w: 78,
			h: 82,
			y: -41
		},
		"lavender": {
			w: 68,
			h: 86,
			y: -48
		},
		"daisy": {
			w: 70,
			h: 70,
			y: -35
		},
		"babys-breath": {
			w: 78,
			h: 80,
			y: -40
		}
	}[id] || {
		w: 72,
		h: 72,
		y: -36
	};
	return `<image href="/flowers/${id}.png" x="${-cfg.w / 2}" y="${cfg.y}" width="${cfg.w}" height="${cfg.h}" preserveAspectRatio="xMidYMid meet" />`;
}
function renderBouquetSVG(state, selectedIdx = -1, interactive = false) {
	const wrap = WRAPS.find((w) => w.id === state.wrap) || WRAPS[0];
	const ribbon = RIBBONS.find((r) => r.id === state.ribbon) || RIBBONS[0];
	const flowersSvg = state.flowers.slice(0, 40).map((flower, idx) => {
		const isSelected = interactive && idx === selectedIdx;
		const cursorStyle = interactive ? "cursor: grab;" : "";
		const ring = isSelected ? `<circle cx="0" cy="0" r="38" fill="rgba(190, 18, 60, 0.08)" stroke="#be123c" stroke-width="2" stroke-dasharray="5 4" />` : "";
		return `<g data-flower-idx="${idx}" style="${cursorStyle}" transform="translate(${flower.x}, ${flower.y}) rotate(${flower.r}) scale(${flower.s})">${drawRealisticFlower(flower.id)}${ring}</g>`;
	}).join("");
	return `
<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" class="w-full h-full select-none">
  <defs>
    <filter id="bouquetShadow" x="-15%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#3f221d" flood-opacity="0.14" />
    </filter>
    <filter id="petalShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2d1a16" flood-opacity="0.18" />
    </filter>

    <!-- Paper Gradients -->
    <linearGradient id="wrapMainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${wrap.innerColor}" />
      <stop offset="55%" stop-color="${wrap.mainColor}" />
      <stop offset="100%" stop-color="${wrap.shadowColor}" />
    </linearGradient>
    <linearGradient id="wrapBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${wrap.mainColor}" />
      <stop offset="100%" stop-color="${wrap.shadowColor}" />
    </linearGradient>
    <linearGradient id="wrapSheen" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.3" />
    </linearGradient>

    <!-- Ribbon Gradients -->
    <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${ribbon.color}" />
      <stop offset="60%" stop-color="${ribbon.darkColor}" />
      <stop offset="100%" stop-color="${ribbon.color}" />
    </linearGradient>

    <!-- Flower Gradients -->
    <radialGradient id="roseRedOuter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#f43f5e" />
      <stop offset="60%" stop-color="#e11d48" />
      <stop offset="100%" stop-color="#9f1239" />
    </radialGradient>
    <radialGradient id="roseRedMid" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#e11d48" />
      <stop offset="100%" stop-color="#881337" />
    </radialGradient>
    <radialGradient id="roseRedDeep" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#be123c" />
      <stop offset="100%" stop-color="#4c0519" />
    </radialGradient>
    <linearGradient id="roseRedLight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fda4af" />
      <stop offset="100%" stop-color="#e11d48" />
    </linearGradient>

    <radialGradient id="rosePinkOuter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fbcfe8" />
      <stop offset="55%" stop-color="#f472b6" />
      <stop offset="100%" stop-color="#db2777" />
    </radialGradient>
    <radialGradient id="rosePinkMid" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f472b6" />
      <stop offset="100%" stop-color="#be185d" />
    </radialGradient>
    <radialGradient id="rosePinkDeep" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#db2777" />
      <stop offset="100%" stop-color="#831843" />
    </radialGradient>

    <linearGradient id="tulipMain" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="55%" stop-color="#facc15" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
    <linearGradient id="tulipBack" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
    <linearGradient id="tulipLight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef9c3" />
      <stop offset="100%" stop-color="#facc15" />
    </linearGradient>

    <linearGradient id="sunPetal" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="65%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
    <radialGradient id="sunCenter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#78350f" />
      <stop offset="70%" stop-color="#451a03" />
      <stop offset="100%" stop-color="#270e02" />
    </radialGradient>

    <linearGradient id="lilyPetalFront" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="80%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="lilyPetalBack" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f1f5f9" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>

    <radialGradient id="daisyCenter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="65%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </radialGradient>
  </defs>

  <g filter="url(#bouquetShadow)">
    <!-- 1. Korean-Style Tall Fanned Back Wrapping Paper Sheets -->
    <!-- Far Left Diamond Sheet -->
    <path d="M185,330 L42,175 L108,85 L200,175 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.7" />
    <!-- Far Right Diamond Sheet -->
    <path d="M215,330 L358,175 L292,85 L200,175 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.7" />
    <!-- Center Crown Sheet -->
    <path d="M175,330 L118,68 L200,42 L282,68 L225,330 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.8" />
    <!-- Mid Left & Right Soft Translucent Layers -->
    <path d="M185,335 L68,145 L145,92 L205,235 Z" fill="${wrap.innerColor}" opacity="0.88" stroke="${wrap.shadowColor}" stroke-width="0.8" />
    <path d="M215,335 L332,145 L255,92 L195,235 Z" fill="${wrap.innerColor}" opacity="0.88" stroke="${wrap.shadowColor}" stroke-width="0.8" />

    <!-- 2. Inner Soft White Tissue Paper Ruffles (hugs the flowers) -->
    <path d="M105,195 Q135,120 200,115 Q265,120 295,195 Q250,285 200,320 Q150,285 105,195 Z" fill="#ffffff" opacity="0.78" />

    <!-- 3. Lush Eucalyptus & Fern Greenery Framing -->
    <g fill="#4d7c0f" opacity="0.9">
      <ellipse cx="98" cy="145" rx="14" ry="30" transform="rotate(-40 98 145)" />
      <ellipse cx="302" cy="145" rx="14" ry="30" transform="rotate(40 302 145)" />
      <ellipse cx="132" cy="100" rx="12" ry="26" transform="rotate(-22 132 100)" fill="#65a30d" />
      <ellipse cx="268" cy="100" rx="12" ry="26" transform="rotate(22 268 100)" fill="#65a30d" />
      <ellipse cx="86" cy="200" rx="12" ry="26" transform="rotate(-55 86 200)" fill="#3f6212" />
      <ellipse cx="314" cy="200" rx="12" ry="26" transform="rotate(55 314 200)" fill="#3f6212" />
      <ellipse cx="200" cy="86" rx="11" ry="24" fill="#65a30d" />
    </g>

    <!-- 4. Lush Dome of Flowers -->
    <g filter="url(#petalShadow)">${flowersSvg}</g>

    <!-- 5. Flared Lower Paper Skirt (Hourglass silhouette below ribbon) -->
    <path d="M168,332 L112,442 Q200,462 288,442 L232,332 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.6" />
    <path d="M174,335 L138,446 Q200,458 262,446 L226,335 Z" fill="${wrap.innerColor}" opacity="0.55" />

    <!-- 6. Front Overlapping Diagonal Korean V-Folds (covers stems completely!) -->
    <!-- Left Front Fold -->
    <path d="M72,202 Q135,248 212,335 L168,338 Q112,282 72,202 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.85" />
    <!-- Right Front Fold -->
    <path d="M328,202 Q265,248 188,335 L232,338 Q288,282 328,202 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.85" />
    <!-- Center Soft Front Collar -->
    <path d="M112,248 Q200,290 288,248 L230,336 Q200,346 170,336 Z" fill="url(#wrapMainGrad)" opacity="0.96" />
    <path d="M112,248 Q200,290 288,248 L230,336 Q200,346 170,336 Z" fill="url(#wrapSheen)" />

    <!-- 7. Glossy Satin Ribbon Band, Bow & Long Flowing Tails -->
    <!-- Ribbon Waist Band -->
    <rect x="164" y="324" width="72" height="20" rx="6" fill="url(#ribbonGrad)" />
    <rect x="164" y="328" width="72" height="5" rx="2" fill="#ffffff" opacity="0.25" />

    <!-- Long Flowing Ribbon Tails -->
    <path d="M194,340 Q176,395 152,452 L172,446 Q190,398 200,344 Z" fill="${ribbon.darkColor}" />
    <path d="M206,340 Q224,395 248,454 L228,448 Q210,398 200,344 Z" fill="${ribbon.color}" />
    <path d="M206,340 Q224,395 248,454 L240,451 Q218,395 202,342 Z" fill="#ffffff" opacity="0.22" />

    <!-- Lush Bow Loops -->
    <g transform="translate(200, 334)">
      <!-- Left Loop -->
      <path d="M-4,0 C-56,-32 -66,24 -4,8 Z" fill="url(#ribbonGrad)" stroke="${ribbon.darkColor}" stroke-width="0.8" />
      <path d="M-8,-2 C-42,-18 -46,10 -8,4 Z" fill="#ffffff" opacity="0.2" />
      <!-- Right Loop -->
      <path d="M4,0 C56,-32 66,24 4,8 Z" fill="url(#ribbonGrad)" stroke="${ribbon.darkColor}" stroke-width="0.8" />
      <path d="M8,-2 C42,-18 46,10 8,4 Z" fill="#ffffff" opacity="0.2" />
      <!-- Center Knot -->
      <rect x="-10" y="-9" width="20" height="18" rx="6" fill="${ribbon.darkColor}" />
      <rect x="-7" y="-6" width="14" height="5" rx="2.5" fill="#ffffff" opacity="0.28" />
    </g>
  </g>
</svg>`;
}
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const SAMPLE_BOUQUETS = [
		{
			title: "Crimson Romance",
			tag: "Romantis",
			desc: "Perpaduan mawar merah, mawar pink, dan baby’s breath dalam balutan kertas kraft klasik.",
			state: {
				flowers: [
					"rose-red",
					"rose-pink",
					"rose-red",
					"babys-breath",
					"rose-red",
					"rose-pink",
					"rose-red",
					"babys-breath",
					"rose-pink",
					"rose-red"
				].map((id, i) => createPlacedFlower(id, i)),
				wrap: "kraft",
				ribbon: "crimson",
				to: "",
				from: "",
				message: "",
				cardTheme: "romantic"
			}
		},
		{
			title: "Pastel Blossom",
			tag: "Manis & Lembut",
			desc: "Mawar pink lembut, lily putih, dan lavender dengan kertas pastel pink & pita dusty rose.",
			state: {
				flowers: [
					"rose-pink",
					"lily-white",
					"rose-pink",
					"lavender",
					"babys-breath",
					"rose-pink",
					"lily-white",
					"daisy",
					"rose-pink",
					"lavender"
				].map((id, i) => createPlacedFlower(id, i)),
				wrap: "blush",
				ribbon: "rose",
				to: "",
				from: "",
				message: "",
				cardTheme: "romantic"
			}
		},
		{
			title: "Sunny Meadow",
			tag: "Ceria & Hangat",
			desc: "Bunga matahari, tulip kuning, dan daisy segar dengan kertas sage green & pita champagne.",
			state: {
				flowers: [
					"sunflower",
					"tulip-yellow",
					"daisy",
					"sunflower",
					"babys-breath",
					"tulip-yellow",
					"daisy",
					"sunflower",
					"tulip-yellow",
					"babys-breath"
				].map((id, i) => createPlacedFlower(id, i)),
				wrap: "sage",
				ribbon: "champagne",
				to: "",
				from: "",
				message: "",
				cardTheme: "warm"
			}
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Floristia — Rangkai Buket Bunga Custom & Kartu Ucapan",
		"data-astro-cid-lcdefpme": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="landing" data-astro-cid-lcdefpme><!-- Navbar --><header class="nav" data-astro-cid-lcdefpme><a href="/" class="brand" data-astro-cid-lcdefpme><span class="brand-icon" data-astro-cid-lcdefpme>💐</span><span class="brand-name font-serif" data-astro-cid-lcdefpme>Floristia</span></a><nav class="nav-actions" data-astro-cid-lcdefpme><a href="/studio" class="btn-nav-primary" data-astro-cid-lcdefpme>Mulai Rangkai 💐</a></nav></header><!-- Hero --><section class="hero" data-astro-cid-lcdefpme><div class="hero-badge" data-astro-cid-lcdefpme>✨ Custom Digital Bouquet &amp; Greeting Card</div><h1 class="hero-title font-serif" data-astro-cid-lcdefpme>Rangkai Buket Bunga Impianmu,<br data-astro-cid-lcdefpme>Kirim Link Spesial ke Orang Tersayang</h1><p class="hero-sub" data-astro-cid-lcdefpme>Pilih bunga favoritmu, atur posisi &amp; ukurannya sesuka hati, tulis kartu ucapan manis, dan bagikan lewat link custom yang cantik.</p><div class="hero-cta" data-astro-cid-lcdefpme><a href="/studio" class="btn-hero-primary" data-astro-cid-lcdefpme>Mulai Rangkai Buket 💐</a></div></section><!-- Sample Bouquets --><section class="samples" data-astro-cid-lcdefpme><div class="samples-head" data-astro-cid-lcdefpme><h2 class="font-serif" data-astro-cid-lcdefpme>Inspirasi Rangkaian Buket</h2><p data-astro-cid-lcdefpme>Beberapa contoh buket yang bisa kamu buat dan kreasikan sendiri di studio.</p></div><div class="samples-grid" data-astro-cid-lcdefpme>${SAMPLE_BOUQUETS.map((sample) => renderTemplate`<article class="sample-card" data-astro-cid-lcdefpme><div class="sample-preview" data-astro-cid-lcdefpme>${unescapeHTML(renderBouquetSVG(sample.state))}</div><div class="sample-body" data-astro-cid-lcdefpme><span class="sample-tag" data-astro-cid-lcdefpme>${sample.tag}</span><h3 class="font-serif" data-astro-cid-lcdefpme>${sample.title}</h3><p data-astro-cid-lcdefpme>${sample.desc}</p><a href="/studio" class="sample-btn" data-astro-cid-lcdefpme>Buat Seperti Ini →</a></div></article>`)}</div></section><footer class="footer" data-astro-cid-lcdefpme><p data-astro-cid-lcdefpme>© 2026 Floristia — Dibuat dengan penuh kehangatan 💐</p></footer></div>` })}${renderScript($$result, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/index.astro", void 0);
var $$file = "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
