import { pgTable, serial, text, jsonb, timestamp } from 'drizzle-orm/pg-core';
import type { BouquetState } from '../lib/bouquet';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const bouquets = pgTable('bouquets', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  data: jsonb('data').$type<BouquetState>().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
