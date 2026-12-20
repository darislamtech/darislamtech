// The learning platform: each series' questions (with their answers, which never live in the public repository) and
// what each learner did: one graded submission per lesson, final exam attempts, and the series completion that their
// shareable congratulation reads. Every row of a learner goes when their account is deleted (cascade).
import { sql } from "drizzle-orm";
import { index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { user } from "./auth";

const userId = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

/**
 * A question of a series: one of a lesson's three (`kind` "lesson") or one of the final exam's bank (`kind` "exam",
 * where `lesson` is the lesson it comes from). Loaded with `npm run db:seed-questions`; `key` keeps a question's row
 * (and the answers that point at it) the same when the file is loaded again.
 */
export const question = pgTable(
  "question",
  {
    id: serial("id").primaryKey(),
    key: text("key").notNull().unique(),
    series: text("series").notNull(),
    kind: text("kind", { enum: ["lesson", "exam"] }).notNull(),
    lesson: integer("lesson").notNull(),
    /** The exam bank's unit (a group of lessons), so each exam draws from every unit. Empty for lesson questions. */
    unit: integer("unit"),
    position: integer("position").notNull(),
    text: text("text").notNull(),
    options: jsonb("options").$type<string[]>().notNull(),
    /** Index of the right option in `options`. Never sent to the browser before the learner answers. */
    answer: integer("answer").notNull(),
  },
  (table) => [index("question_series_kind_idx").on(table.series, table.kind, table.lesson)],
);

/** A learner's answers to one lesson's questions: one submission only, graded on the server. */
export const lessonSubmission = pgTable(
  "lesson_submission",
  {
    id: serial("id").primaryKey(),
    userId: userId(),
    series: text("series").notNull(),
    lesson: integer("lesson").notNull(),
    /** The chosen option of each question, in the lesson's question order. */
    answers: jsonb("answers").$type<number[]>().notNull(),
    correct: integer("correct").notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("lesson_submission_once_idx").on(table.userId, table.series, table.lesson)],
);

/** One question of an exam attempt and the order its options were shown in (indexes into the question's options). */
export type ExamItem = { question: number; order: number[] };

/** A final exam attempt: its questions, the answers saved as the learner goes, and its grade once submitted. */
export const examAttempt = pgTable(
  "exam_attempt",
  {
    id: serial("id").primaryKey(),
    userId: userId(),
    series: text("series").notNull(),
    items: jsonb("items").$type<ExamItem[]>().notNull(),
    /** Question id → the chosen option, as an index into the question's own options (not the shown order). */
    answers: jsonb("answers").$type<Record<string, number>>().notNull().default({}),
    startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
    deadline: timestamp("deadline", { withTimezone: true }).notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    correct: integer("correct"),
  },
  (table) => [
    index("exam_attempt_user_series_idx").on(table.userId, table.series),
    // At most one attempt in progress per learner and series, even if "start" is pressed twice at once.
    uniqueIndex("exam_attempt_one_open_idx")
      .on(table.userId, table.series)
      .where(sql`${table.submittedAt} is null`),
  ],
);

/**
 * A series the learner passed (75% or more). `id` is the random code in the link of their congratulation page, the
 * one page that shows their name to whoever they share it with.
 */
export const seriesCompletion = pgTable(
  "series_completion",
  {
    id: text("id").primaryKey(),
    userId: userId(),
    series: text("series").notNull(),
    /** The series grade out of 100, rounded, when the learner passed. */
    score: integer("score").notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("series_completion_once_idx").on(table.userId, table.series)],
);
