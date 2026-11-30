import { SignJWT, jwtVerify } from "jose";
// src/lib/auth.ts
var SECRET = new TextEncoder().encode(process.env.AUTH_SECRET || "floristia-dev-secret-change-in-production");
var SESSION_COOKIE = "floristia_session";
async function signSession(user) {
	return new SignJWT({
		id: user.id,
		username: user.username
	}).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(SECRET);
}
async function verifySession(token) {
	try {
		const { payload } = await jwtVerify(token, SECRET);
		if (typeof payload.id === "number" && typeof payload.username === "string") return {
			id: payload.id,
			username: payload.username
		};
		return null;
	} catch {
		return null;
	}
}
async function getSessionUser(cookies) {
	const token = cookies.get(SESSION_COOKIE)?.value;
	if (!token) return null;
	return verifySession(token);
}
export { getSessionUser as n, signSession as r, SESSION_COOKIE as t };
