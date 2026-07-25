import {
  pgTable,
  serial,
  text,
  varchar,
  timestamp,
  integer,
  jsonb,
  boolean,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  locale: varchar("locale", { length: 5 }).notNull().default("ar"),
  credits: integer("credits").notNull().default(3),
  referralCode: varchar("referral_code", { length: 20 }).notNull().unique(),
  referredBy: integer("referred_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  moduleName: varchar("module_name", { length: 160 }),
  sourceType: varchar("source_type", { length: 20 }).notNull().default("text"), // text | pdf | image
  sourceLocale: varchar("source_locale", { length: 5 }).notNull().default("fr"),
  originalText: text("original_text").notNull(),
  cleanedText: text("cleaned_text"),
  summaryAr: text("summary_ar"),
  summaryFr: text("summary_fr"),
  summaryEn: text("summary_en"),
  status: varchar("status", { length: 20 }).notNull().default("processing"), // processing | done | error
  engine: varchar("engine", { length: 10 }).notNull().default("fallback"), // ai | fallback
  shareId: uuid("share_id").defaultRandom().notNull(),
  isPublic: boolean("is_public").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const glossaryTerms = pgTable("glossary_terms", {
  id: serial("id").primaryKey(),
  documentId: integer("document_id")
    .notNull()
    .references(() => documents.id, { onDelete: "cascade" }),
  termFr: varchar("term_fr", { length: 200 }),
  termAr: varchar("term_ar", { length: 200 }),
  termEn: varchar("term_en", { length: 200 }),
  definitionFr: text("definition_fr"),
  definitionAr: text("definition_ar"),
  definitionEn: text("definition_en"),
  position: integer("position").notNull().default(0),
});

export const quizQuestions = pgTable("quiz_questions", {
  id: serial("id").primaryKey(),
  documentId: integer("document_id")
    .notNull()
    .references(() => documents.id, { onDelete: "cascade" }),
  questionAr: text("question_ar").notNull(),
  questionFr: text("question_fr").notNull(),
  questionEn: text("question_en").notNull(),
  options: jsonb("options").notNull(), // { ar: string[], fr: string[], en: string[] }
  correctIndex: integer("correct_index").notNull().default(0),
  position: integer("position").notNull().default(0),
});

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  provider: varchar("provider", { length: 30 }).notNull().default("chargily"),
  checkoutId: varchar("checkout_id", { length: 120 }),
  amount: integer("amount").notNull(),
  currency: varchar("currency", { length: 10 }).notNull().default("dzd"),
  credits: integer("credits").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"), // pending | paid | failed
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
