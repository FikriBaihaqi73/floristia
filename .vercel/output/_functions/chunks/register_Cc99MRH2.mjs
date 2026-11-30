import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { d as maybeRenderHead, r as renderComponent, u as renderTemplate } from "./server__wxUv4NK.mjs";
import { t as createAstro } from "./compiler_D21-7jnd.mjs";
import { n as renderScript, r as createComponent, t as $$Layout } from "./Layout_ClGwsHUa.mjs";
import { n as getSessionUser } from "./auth_DK9ARJLb.mjs";
// src/pages/register.astro
var register_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Register,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Register = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Register;
	if (await getSessionUser(Astro.cookies)) return Astro.redirect("/studio");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Daftar Akun — Floristia",
		"data-astro-cid-fvopxden": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="auth-page" data-astro-cid-fvopxden><div class="auth-card" data-astro-cid-fvopxden><a href="/" class="auth-brand" data-astro-cid-fvopxden><span data-astro-cid-fvopxden>💐</span><span class="font-serif" data-astro-cid-fvopxden>Floristia</span></a><h1 class="auth-title font-serif" data-astro-cid-fvopxden>Buat Akun Baru</h1><p class="auth-sub" data-astro-cid-fvopxden>Daftar dengan username untuk mulai merangkai &amp; menyimpan buketmu.</p><form id="register-form" class="auth-form" data-astro-cid-fvopxden><div class="form-group" data-astro-cid-fvopxden><label for="username" data-astro-cid-fvopxden>Username</label><input id="username" name="username" type="text" required minlength="3" maxlength="24" placeholder="contoh: sari_florist" autocomplete="username" data-astro-cid-fvopxden></div><div class="form-group" data-astro-cid-fvopxden><label for="password" data-astro-cid-fvopxden>Password</label><input id="password" name="password" type="password" required minlength="6" placeholder="Minimal 6 karakter" autocomplete="new-password" data-astro-cid-fvopxden></div><div class="form-group" data-astro-cid-fvopxden><label for="confirmPassword" data-astro-cid-fvopxden>Verifikasi Password</label><input id="confirmPassword" name="confirmPassword" type="password" required minlength="6" placeholder="Ulangi password" autocomplete="new-password" data-astro-cid-fvopxden></div><p id="error-msg" class="error-msg hidden" data-astro-cid-fvopxden></p><button type="submit" id="btn-submit" class="btn-submit" data-astro-cid-fvopxden>Daftar Sekarang</button></form><p class="auth-footer" data-astro-cid-fvopxden>Sudah punya akun? <a href="/login" data-astro-cid-fvopxden>Masuk di sini</a></p></div></div>` })}${renderScript($$result, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/register.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/register.astro", void 0);
var $$file = "/home/baihaqi/Documents/proyek/bucket-flower/src/pages/register.astro";
var $$url = "/register";
// \0virtual:astro:page:src/pages/register@_@astro
var page = () => register_exports;
export { page };
