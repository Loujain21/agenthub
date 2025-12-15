import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// AI Agent schema
export const agents = pgTable("agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  price: real("price").notNull(),
  pricingModel: text("pricing_model").notNull(),
  rating: real("rating").notNull(),
  usageCount: integer("usage_count").notNull(),
  features: text("features").array().notNull(),
  iconType: text("icon_type").notNull(),
  websiteUrl: text("website_url"),
});

export const agentsRelations = relations(agents, ({ many }) => ({
  reviews: many(reviews),
}));

export const insertAgentSchema = createInsertSchema(agents).omit({
  id: true,
});

export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agents.$inferSelect;

// Reviews schema
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => agents.id),
  authorName: text("author_name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const reviewsRelations = relations(reviews, ({ one }) => ({
  agent: one(agents, {
    fields: [reviews.agentId],
    references: [agents.id],
  }),
}));

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
});

export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;

// Email subscriptions for notifications
export const emailSubscriptions = pgTable("email_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertEmailSubscriptionSchema = createInsertSchema(emailSubscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertEmailSubscription = z.infer<typeof insertEmailSubscriptionSchema>;
export type EmailSubscription = typeof emailSubscriptions.$inferSelect;

// Agent requests from users
export const agentRequests = pgTable("agent_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentName: text("agent_name").notNull(),
  websiteUrl: text("website_url"),
  userEmail: text("user_email").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertAgentRequestSchema = createInsertSchema(agentRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertAgentRequest = z.infer<typeof insertAgentRequestSchema>;
export type AgentRequest = typeof agentRequests.$inferSelect;

// Contact click tracking
export const contactClicks = pgTable("contact_clicks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => agents.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertContactClickSchema = createInsertSchema(contactClicks).omit({
  id: true,
  createdAt: true,
});

export type InsertContactClick = z.infer<typeof insertContactClickSchema>;
export type ContactClick = typeof contactClicks.$inferSelect;

// Category type for filtering
export type Category = 
  | "all"
  | "productivity"
  | "creative"
  | "analytics"
  | "research"
  | "customer-service"
  | "development"
  | "marketing";
