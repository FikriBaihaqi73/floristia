import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import { t as SESSION_COOKIE } from "./auth_DK9ARJLb.mjs";
// src/pages/api/auth/logout.ts
var logout_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ cookies }) => {
	cookies.delete(SESSION_COOKIE, { path: "/" });
	return new Response(JSON.stringify({ ok: true }), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/api/auth/logout@_@ts
var page = () => logout_exports;
export { page };
