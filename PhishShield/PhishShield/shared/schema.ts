import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const urlAnalysis = pgTable("url_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  url: text("url").notNull(),
  isPhishing: boolean("is_phishing").notNull(),
  threatLevel: text("threat_level").notNull(), // "low", "medium", "high", "critical"
  confidence: integer("confidence").notNull(), // 0-100
  domainAge: integer("domain_age"), // in days
  sslValid: boolean("ssl_valid"),
  analysisTime: integer("analysis_time"), // in milliseconds
  metadata: jsonb("metadata"), // additional analysis data
  createdAt: timestamp("created_at").defaultNow(),
});

export const batchAnalysis = pgTable("batch_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalUrls: integer("total_urls").notNull(),
  processedUrls: integer("processed_urls").notNull(),
  safeUrls: integer("safe_urls").notNull(),
  phishingUrls: integer("phishing_urls").notNull(),
  suspiciousUrls: integer("suspicious_urls").notNull(),
  status: text("status").notNull(), // "processing", "completed", "failed"
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertUrlAnalysisSchema = createInsertSchema(urlAnalysis).omit({
  id: true,
  createdAt: true,
});

export const insertBatchAnalysisSchema = createInsertSchema(batchAnalysis).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const singleUrlRequestSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
});

export const batchUrlRequestSchema = z.object({
  urls: z.array(z.string().url()).min(1, "At least one URL is required").max(100, "Maximum 100 URLs allowed"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type UrlAnalysis = typeof urlAnalysis.$inferSelect;
export type InsertUrlAnalysis = z.infer<typeof insertUrlAnalysisSchema>;
export type BatchAnalysis = typeof batchAnalysis.$inferSelect;
export type InsertBatchAnalysis = z.infer<typeof insertBatchAnalysisSchema>;
export type SingleUrlRequest = z.infer<typeof singleUrlRequestSchema>;
export type BatchUrlRequest = z.infer<typeof batchUrlRequestSchema>;
