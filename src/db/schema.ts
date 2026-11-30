import { boolean, integer, jsonb, pgTable, real, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"),
  name: text("name").notNull(),
  nativeLang: text("native_lang").notNull().default("en"),
  goal: text("goal").notNull().default("conversation"),
  targetLevel: text("target_level").notNull().default("C1"),
  role: text("role").notNull().default("learner"),
  isGuest: boolean("is_guest").notNull().default(false),
  avatar: text("avatar").notNull().default("🦜"),
  xp: integer("xp").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  lastStudyDate: text("last_study_date"),
  minutesStudied: integer("minutes_studied").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const levels = pgTable("levels", {
  id: text("id").primaryKey(),
  titleEn: text("title_en").notNull(),
  titleAr: text("title_ar").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionAr: text("description_ar").notNull(),
  orderIndex: integer("order_index").notNull(),
  status: text("status").notNull().default("published"),
  color: text("color").notNull().default("violet"),
});

export const units = pgTable("units", {
  id: serial("id").primaryKey(),
  levelId: text("level_id").notNull().references(() => levels.id, { onDelete: "cascade" }),
  titleEn: text("title_en").notNull(),
  titleAr: text("title_ar").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionAr: text("description_ar").notNull(),
  orderIndex: integer("order_index").notNull(),
  status: text("status").notNull().default("published"),
});

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  unitId: integer("unit_id").notNull().references(() => units.id, { onDelete: "cascade" }),
  titleEn: text("title_en").notNull(),
  titleAr: text("title_ar").notNull(),
  summaryEn: text("summary_en").notNull(),
  summaryAr: text("summary_ar").notNull(),
  cefr: text("cefr").notNull(),
  orderIndex: integer("order_index").notNull(),
  minutes: integer("minutes").notNull().default(10),
  objectives: jsonb("objectives").$type<string[]>().notNull().default([]),
  content: jsonb("content").$type<LessonContent>().notNull(),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type WordEntry = { es: string; ar: string; en: string; pos: string; example: string; exampleEn: string };
export type PhraseEntry = { es: string; ar: string; en: string; note?: string };
export type Exercise =
  | { id: string; type: "mcq"; prompt: string; options: string[]; answer: string; explanation: string; hint?: string }
  | { id: string; type: "blank"; prompt: string; answer: string; explanation: string; hint?: string }
  | { id: string; type: "match"; prompt: string; pairs: { left: string; right: string }[]; explanation: string }
  | { id: string; type: "order"; prompt: string; tokens: string[]; answer: string; explanation: string }
  | { id: string; type: "translate"; prompt: string; answer: string; alternatives?: string[]; explanation: string }
  | { id: string; type: "listen"; prompt: string; audioText: string; options: string[]; answer: string; explanation: string }
  | { id: string; type: "read"; passage: string; question: string; options: string[]; answer: string; explanation: string }
  | { id: string; type: "correct"; prompt: string; answer: string; explanation: string };

export type LessonContent = {
  dialogue: { speaker: string; es: string; ar: string; en: string }[];
  vocabulary: WordEntry[];
  phrases: PhraseEntry[];
  grammar: { title: string; explanation: string; examples: string[] };
  exercises: Exercise[];
};

export const progress = pgTable("progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  completed: boolean("completed").notNull().default(false),
  bestScore: integer("best_score").notNull().default(0),
  attempts: integer("attempts").notNull().default(0),
  lastStudiedAt: timestamp("last_studied_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("progress_user_lesson").on(t.userId, t.lessonId)]);

export const vocabulary = pgTable("vocabulary", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  spanish: text("spanish").notNull(),
  arabic: text("arabic").notNull(),
  english: text("english").notNull(),
  partOfSpeech: text("part_of_speech").notNull().default("noun"),
  cefr: text("cefr").notNull().default("A1"),
  exampleEs: text("example_es").notNull().default(""),
  exampleEn: text("example_en").notNull().default(""),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const reviewCards = pgTable("review_cards", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  vocabularyId: integer("vocabulary_id").notNull().references(() => vocabulary.id, { onDelete: "cascade" }),
  ease: real("ease").notNull().default(2.5),
  intervalDays: integer("interval_days").notNull().default(0),
  repetitions: integer("repetitions").notNull().default(0),
  lapses: integer("lapses").notNull().default(0),
  dueAt: timestamp("due_at", { withTimezone: true }).notNull().defaultNow(),
  lastGrade: integer("last_grade"),
}, (t) => [uniqueIndex("review_user_word").on(t.userId, t.vocabularyId)]);

// A separate review schedule for vocabulary encountered in adaptive practice.
// The stable lesson/word index lets published lesson content remain the source of truth.
export const practiceCards = pgTable("practice_cards", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  wordIndex: integer("word_index").notNull(),
  ease: real("ease").notNull().default(2.5),
  intervalDays: integer("interval_days").notNull().default(0),
  repetitions: integer("repetitions").notNull().default(0),
  lapses: integer("lapses").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
  incorrectCount: integer("incorrect_count").notNull().default(0),
  dueAt: timestamp("due_at", { withTimezone: true }).notNull().defaultNow(),
  lastPracticedAt: timestamp("last_practiced_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("practice_card_user_lesson_word").on(t.userId, t.lessonId, t.wordIndex)]);

export type PracticeBreakdown = { mode: "meaning" | "recall" | "listen" | "context"; correct: number; total: number }[];

// The client-generated id is an idempotency key for retries and offline sync.
export const practiceSessions = pgTable("practice_sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  questionCount: integer("question_count").notNull(),
  correctCount: integer("correct_count").notNull(),
  hintedCount: integer("hinted_count").notNull().default(0),
  durationSeconds: integer("duration_seconds").notNull().default(0),
  breakdown: jsonb("breakdown").$type<PracticeBreakdown>().notNull().default([]),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
});

// Daily offline conversation practice. Scripts are bundled with the app, so
// this works with no network; only the score/attempt log is stored here.
export const conversationProgress = pgTable("conversation_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  conversationId: text("conversation_id").notNull(),
  day: text("day").notNull(),
  bestScore: integer("best_score").notNull().default(0),
  attempts: integer("attempts").notNull().default(0),
  turnsSpoken: integer("turns_spoken").notNull().default(0),
  lastPracticedAt: timestamp("last_practiced_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("conversation_progress_user_conv_day").on(t.userId, t.conversationId, t.day)]);

// The 150-day A1→C2 plan. Schedule entries are derived from the curriculum, so
// only the learner's start date, pace and chosen intensity need persisting.
export const learningPlans = pgTable("learning_plans", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
  startDate: text("start_date").notNull(),
  totalDays: integer("total_days").notNull().default(150),
  dailyMinutes: integer("daily_minutes").notNull().default(25),
  pace: text("pace").notNull().default("balanced"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const activities = pgTable("activities", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  day: text("day").notNull(),
  minutes: integer("minutes").notNull().default(0),
  xp: integer("xp").notNull().default(0),
  lessons: integer("lessons").notNull().default(0),
  exercises: integer("exercises").notNull().default(0),
  correct: integer("correct").notNull().default(0),
}, (t) => [uniqueIndex("activity_user_day").on(t.userId, t.day)]);

export const achievements = pgTable("achievements", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  code: text("code").notNull(),
  unlockedAt: timestamp("unlocked_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("achievement_user_code").on(t.userId, t.code)]);

export const translations = pgTable("translations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sourceLang: text("source_lang").notNull(),
  targetLang: text("target_lang").notNull(),
  sourceText: text("source_text").notNull(),
  translatedText: text("translated_text").notNull(),
  favorite: boolean("favorite").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  scenario: text("scenario").notNull(),
  level: text("level").notNull().default("A1"),
  mode: text("mode").notNull().default("rule-based"),
  messages: jsonb("messages").$type<{ role: "tutor" | "learner"; text: string; translation?: string; correction?: string; tip?: string; at: string }[]>().notNull().default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contentPackages = pgTable("content_packages", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  version: integer("version").notNull().default(1),
  sizeKb: integer("size_kb").notNull().default(0),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("package_lesson").on(t.lessonId)]);

export const syncEvents = pgTable("sync_events", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  entity: text("entity").notNull(),
  entityId: text("entity_id").notNull(),
  operation: text("operation").notNull(),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull().default({}),
  deviceId: text("device_id").notNull().default("web"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  appliedAt: timestamp("applied_at", { withTimezone: true }),
});

export const aiConfigs = pgTable("ai_configs", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: jsonb("value").$type<Record<string, unknown>>().notNull().default({}),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
