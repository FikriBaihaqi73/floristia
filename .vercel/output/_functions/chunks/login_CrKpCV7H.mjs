import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { r as users, t as db } from "./db_Cb0JDSJF.mjs";
import { r as signSession, t as SESSION_COOKIE } from "./auth_DK9ARJLb.mjs";
// src/pages/api/auth/login.ts
var login_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	try {
		const body = await request.json();
		const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
		const password = typeof body?.password === "string" ? body.password : "";
		if (!username || !password) return new Response(JSON.stringify({ error: "Username dan password wajib diisi." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const rows = await db.select().from(users).where(eq(users.username, username));
		if (rows.length === 0) return new Response(JSON.stringify({ error: "Username atau password salah." }), {
			status: 401,
			headers: { "Content-Type": "application/json" }
		});
		const user = rows[0];
		if (!await bcrypt.compare(password, user.passwordHash)) return new Response(JSON.stringify({ error: "Username atau password salah." }), {
			status: 401,
			headers: { "Content-Type": "application/json" }
		});
		const token = await signSession({
			id: user.id,
			username: user.username
		});
		cookies.set(SESSION_COOKIE, token, {
			path: "/",
			httpOnly: true,
			sameSite: "lax",
			maxAge: 604800
		});
		return new Response(JSON.stringify({ user: {
			id: user.id,
			username: user.username
		} }), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		console.error("Login error:", err);
		return new Response(JSON.stringify({ error: "Gagal login. Pastikan database sudah terhubung." }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/auth/login@_@ts
var page = () => login_exports;
export { page };
