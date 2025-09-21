import { uuidv7 } from 'uuidv7'

import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { link } from './link';

export const linkAccesses = pgTable("link_accesses", {
  id: serial("id").primaryKey(),
  linkId: text("link_id").references(() => link.id).notNull(),
  accessedAt: timestamp("accessed_at", { withTimezone: true }).defaultNow().notNull(),
});