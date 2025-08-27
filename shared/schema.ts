import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("employee"),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status").notNull().default("active"),
  ownerId: varchar("owner_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const boms = pgTable("boms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  projectId: varchar("project_id").references(() => projects.id).notNull(),
  dealId: varchar("deal_id").references(() => deals.id),
  ownerId: varchar("owner_id").references(() => users.id).notNull(),
  status: text("status").notNull().default("draft"),
  version: text("version").notNull().default("1.0"),
  items: jsonb("items").notNull().default('[]'),
  totalItems: integer("total_items").notNull().default(0),
  currency: jsonb("currency").default('{"code":"USD","symbol":"$","name":"US Dollar"}'),
  locationSettings: jsonb("locationSettings").default('{"offshore":{"country":"","wagesPerHour":35},"onsite":{"country":"","wagesPerHour":150}}'),
  consultingLocationSettings: jsonb("consulting_location_settings").default('{"offshore":{"country":"","wagesPerHour":35,"workingHoursPerDay":8},"onsite":{"country":"","wagesPerHour":150,"workingHoursPerDay":8}}'),
  bauLocationSettings: jsonb("bau_location_settings").default('{"offshore":{"country":"","wagesPerHour":35,"workingHoursPerDay":8},"onsite":{"country":"","wagesPerHour":150,"workingHoursPerDay":8}}'),
  manuallyOverriddenItems: jsonb("manually_overridden_items").default('[]'),
  manuallyOverriddenWages: jsonb("manually_overridden_wages").default('[]'),
  config: jsonb("config").default('{"licenseUnitCost":10,"aiLicenseUnitCost":3,"deviceCount":4800,"licenseDeviceCount":4800,"aiLicenseDeviceCount":4800,"consultingWeeks":12,"consultingHourlyRate":150,"consultingPerDayHours":8,"consultingResources":2.4,"bauHourlyRate":75,"bauPerDayHours":8,"bauResources":1,"bauWeeks":52,"resourceBand":"G7-G10 (Offshore)","bauResourceBand":"G7-G10 (Offshore)","dealDuration":12,"dealDurationUnit":"Months","licenseLabel":"License Unit Cost","aiLicenseLabel":"AI License Unit Cost","deviceCountLabel":"Device Count","assistModuleLabel":"Assist Module Pack","assistModuleUnitCost":5,"assistModuleQuantity":100}'),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const solutions = pgTable("solutions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  dealId: varchar("deal_id").references(() => deals.id),
  ownerId: varchar("owner_id").references(() => users.id).notNull(),
  status: text("status").notNull().default("draft"),
  content: jsonb("content").notNull().default('{}'),
  tags: jsonb("tags").notNull().default('[]'),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const deals = pgTable("deals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dealName: text("deal_name").notNull(),
  clientName: text("client_name").notNull(),
  clientLocation: text("client_location").notNull(),
  industry: text("industry").notNull(),
  scope: text("scope").notNull(),
  userBase: integer("user_base").notNull(),
  deviceBase: integer("device_base").notNull(),
  headquarters: text("headquarters").notNull(),
  totalSites: integer("total_sites").notNull(),
  dedicatedSites: integer("dedicated_sites"),
  dispatchSites: integer("dispatch_sites"),
  remoteSites: integer("remote_sites"),
  ownerId: varchar("owner_id").references(() => users.id).notNull(),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBomSchema = createInsertSchema(boms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSolutionSchema = createInsertSchema(solutions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDealSchema = createInsertSchema(deals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertBom = z.infer<typeof insertBomSchema>;
export type Bom = typeof boms.$inferSelect;
export type InsertSolution = z.infer<typeof insertSolutionSchema>;
export type Solution = typeof solutions.$inferSelect;
export type InsertDeal = z.infer<typeof insertDealSchema>;
export type Deal = typeof deals.$inferSelect;
