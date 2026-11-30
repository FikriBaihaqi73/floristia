import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { r as users, t as db } from "./db_Cb0JDSJF.mjs";
import { r as signSession, t as SESSION_COOKIE } from "./auth_DK9ARJLb.mjs";
// src/pages/api/auth/register.ts
var register_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	try {
		const body = await request.json();
		const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
		const password = typeof body?.password === "string" ? body.password : "";
		const confirmPassword = typeof body?.confirmPassword === "string" ? body.confirmPassword : "";
		if (!/^[a-z0-9_]{3,24}$/.test(username)) return new Response(JSON.stringify({ error: "Username harus 3–24 karakter (huruf kecil, angka, atau _)." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		if (password.length < 6) return new Response(JSON.stringify({ error: "Password minimal 6 karakter." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		if (password !== confirmPassword) return new Response(JSON.stringify({ error: "Verifikasi password tidak cocok." }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		if ((await db.select({ id: users.id }).from(users).where(eq(users.username, username))).length > 0) return new Response(JSON.stringify({ error: `Username "${username}" sudah terdaftar.` }), {
			status: 409,
			headers: { "Content-Type": "application/json" }
		});
		const passwordHash = await bcrypt.hash(password, 10);
		const [created] = await db.insert(users).values({
			username,
			passwordHash
		}).returning({
			id: users.id,
			username: users.username
		});
		const token = await signSession(created);
		cookies.set(SESSION_COOKIE, token, {
			path: "/",
			httpOnly: true,
			sameSite: "lax",
			maxAge: 604800
		});
		return new Response(JSON.stringify({ user: created }), {
			status: 201,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		console.error("Register error:", err);
		return new Response(JSON.stringify({ error: "Gagal mendaftar. Pastikan database sudah terhubung." }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/auth/register@_@ts
var page = () => register_exports;
export { page };
