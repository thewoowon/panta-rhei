import { pgTable, uuid, text, integer, timestamp, boolean } from "drizzle-orm/pg-core";

export const sources = pgTable("sources", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  platform: text("platform").notNull(), // x | newsletter | youtube | manual
  url: text("url").notNull(),
  handle: text("handle"),
  externalFeedUrl: text("external_feed_url"),
  channelId: text("channel_id"),
  priority: integer("priority").notNull().default(3),
  status: text("status").notNull().default("active"), // active | inactive | error
  fetchStrategy: text("fetch_strategy").notNull().default("metadata"), // rss | api | manual | metadata
  lastFetchedAt: timestamp("last_fetched_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contentItems = pgTable("content_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: uuid("source_id").references(() => sources.id),
  platform: text("platform").notNull(), // x | newsletter | youtube | manual
  externalId: text("external_id"),
  url: text("url").notNull().unique(),
  title: text("title").notNull(),
  author: text("author"),
  rawText: text("raw_text"),
  summary: text("summary"),
  oneLine: text("one_line"),
  thumbnailUrl: text("thumbnail_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull().defaultNow(),
  importanceScore: integer("importance_score").notNull().default(0),
  noveltyScore: integer("novelty_score"),
  urgencyScore: integer("urgency_score"),
  tags: text("tags").array().notNull().default([]),
  status: text("status").notNull().default("new"), // new | read | saved | ignored
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const briefings = pgTable("briefings", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type").notNull(), // morning | evening | weekly
  title: text("title").notNull(),
  bodyMarkdown: text("body_markdown").notNull(),
  itemIds: uuid("item_ids").array().notNull().default([]),
  status: text("status").notNull().default("draft"), // draft | sent
  sentAt: timestamp("sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const emailLogs = pgTable("email_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  briefingId: uuid("briefing_id").references(() => briefings.id),
  subject: text("subject").notNull(),
  recipient: text("recipient").notNull(),
  resendMessageId: text("resend_message_id"),
  status: text("status").notNull().default("pending"), // pending | sent | failed
  errorMessage: text("error_message"),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const manualPosts = pgTable("manual_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  bodyMarkdown: text("body_markdown").notNull(),
  status: text("status").notNull().default("draft"), // draft | sent
  sentAt: timestamp("sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Source = typeof sources.$inferSelect;
export type NewSource = typeof sources.$inferInsert;
export type ContentItem = typeof contentItems.$inferSelect;
export type NewContentItem = typeof contentItems.$inferInsert;
export type Briefing = typeof briefings.$inferSelect;
export type NewBriefing = typeof briefings.$inferInsert;
export type EmailLog = typeof emailLogs.$inferSelect;
export type ManualPost = typeof manualPosts.$inferSelect;
export type NewManualPost = typeof manualPosts.$inferInsert;
