import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, r as renderComponent, u as renderTemplate } from "./server__wxUv4NK.mjs";
import { t as createAstro } from "./compiler_D21-7jnd.mjs";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_ClGwsHUa.mjs";
import { n as getSessionUser } from "./auth_DK9ARJLb.mjs";
// src/pages/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Login = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Login;
	if (await getSessionUser(Astro.cookies)) return Astro.redirect("/studio");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Masuk — Floristia",
		"data-astro-cid-sjqh5bze": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="auth-page" data-astro-cid-sjqh5bze><div class="auth-card" data-astro-cid-sjqh5bze><a href="/" class="auth-brand" data-astro-cid-sjqh5bze><span data-astro-cid-sjqh5bze>💐</span><span class="font-serif" data-astro-cid-sjqh5bze>Floristia</span></a><h1 class="auth-title font-serif" data-astro-cid-sjqh5bze>Selamat Datang Kembali</h1><p class="auth-sub" data-astro-cid-sjqh5bze>Masuk dengan username dan password-mu untuk melanjutkan.</p><form id="login-form" class="auth-form" data-astro-cid-sjqh5bze><div class="form-group" data-astro-cid-sjqh5bze><label for="username" data-astro-cid-sjqh5bze>Username</label><input id="username" name="username" type="text" required placeholder="Masukkan username" autocomplete="username" data-astro-cid-sjqh5bze></div><div class="form-group" data-astro-cid-sjqh5bze><label for="password" data-astro-cid-sjqh5bze>Password</label><input id="password" name="password" type="password" required placeholder="Masukkan password" autocomplete="current-password" data-astro-cid-sjqh5bze></div><p id="error-msg" class="error-msg hidden" data-astro-cid-sjqh5bze></p><button type="submit" id="btn-submit" class="btn-submit" data-astro-cid-sjqh5bze>Masuk</button></form><p class="auth-footer" data-astro-cid-sjqh5bze>Belum punya akun? <a href="/register" data-astro-cid-sjqh5bze>Daftar sekarang</a></p></div></div>` })}${renderScript($$result, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/login.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/login.astro", void 0);
var $$file = "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/login.astro";
var $$url = "/login";
// \0virtual:astro:page:src/pages/login@_@astro
var page = () => login_exports;
export { page };
