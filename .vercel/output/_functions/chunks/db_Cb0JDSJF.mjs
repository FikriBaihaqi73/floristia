import { n as __exportAll } from "./rolldown-runtime_BuRBZLzk.mjs";
import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
// src/db/schema.ts
var schema_exports = /* @__PURE__ */ __exportAll({
	bouquets: () => bouquets,
	users: () => users
});
var users = pgTable("users", {
	id: serial("id").primaryKey(),
	username: text("username").notNull().unique(),
	passwordHash: text("password_hash").notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull()
});
var bouquets = pgTable("bouquets", {
	id: serial("id").primaryKey(),
	slug: text("slug").notNull().unique(),
	data: jsonb("data").$type().notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull()
});
// src/db/index.ts
var connectionString = process.env.DATABASE_URL || "postgres://localhost:5432/bucket_flower";
var client = postgres(connectionString, { prepare: false });
var db = drizzle(client, { schema: schema_exports });
export { bouquets as n, users as r, db as t };
