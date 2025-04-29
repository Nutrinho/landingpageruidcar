import { pgTable, text, serial, integer, boolean, timestamp, foreignKey, json, primaryKey } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Usuários
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  company: text("company"),
  role: text("role").default("user"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  email: true,
  company: true,
});

export const usersRelations = relations(users, ({ many }) => ({
  calculations: many(roiCalculations),
  contacts: many(contactMessages),
}));

// Mensagens de contato
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  fullName: text("full_name").notNull(),
  company: text("company"),
  email: text("email").notNull(),
  whatsapp: text("whatsapp"),
  country: text("country"),
  businessType: text("business_type"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  responded: boolean("responded").default(false),
});

export const insertContactSchema = createInsertSchema(contactMessages).pick({
  userId: true,
  fullName: true,
  company: true,
  email: true,
  whatsapp: true,
  country: true,
  businessType: true,
  message: true,
});

export const contactRelations = relations(contactMessages, ({ one }) => ({
  user: one(users, {
    fields: [contactMessages.userId],
    references: [users.id],
  }),
}));

// Cálculos ROI
export const roiCalculations = pgTable("roi_calculations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  services: integer("services").notNull(),
  ticket: integer("ticket").notNull(),
  noisePercent: integer("noise_percent").notNull(),
  diagnosisValue: integer("diagnosis_value").notNull(),
  result: json("result").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCalculationSchema = createInsertSchema(roiCalculations).pick({
  userId: true,
  services: true,
  ticket: true,
  noisePercent: true,
  diagnosisValue: true,
  result: true,
});

export const calculationsRelations = relations(roiCalculations, ({ one }) => ({
  user: one(users, {
    fields: [roiCalculations.userId],
    references: [users.id],
  }),
}));

// Depoimentos
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  testimonial: text("testimonial").notNull(),
  mediaType: text("media_type").default("text"), // text, video, audio
  mediaUrl: text("media_url"),
  company: text("company"),
  statsJson: json("stats_json"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).pick({
  name: true,
  location: true,
  testimonial: true,
  mediaType: true,
  mediaUrl: true,
  company: true,
  statsJson: true,
  featured: true,
});

// Exportar tipos
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertCalculation = z.infer<typeof insertCalculationSchema>;
export type RoiCalculation = typeof roiCalculations.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;
