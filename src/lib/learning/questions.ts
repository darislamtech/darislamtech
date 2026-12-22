// Reading a series' questions for the pages, on the server. The answers stay here: a page gets a question's text and
// options, and after the learner's one submission, only whether each of their answers was right.
import "server-only";
import { and, asc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { examAttempt, lessonSubmission, question, seriesCompletion, user, type ExamItem } from "@/db/schema";

export type ShownQuestion = { id: number; text: string; options: string[] };

/** A lesson's questions in order, without their answers. */
export async function getLessonQuestions(series: string, lesson: number): Promise<ShownQuestion[]> {
  return db
    .select({ id: question.id, text: question.text, options: question.options })
    .from(question)
    .where(and(eq(question.series, series), eq(question.kind, "lesson"), eq(question.lesson, lesson)))
    .orderBy(asc(question.position));
}

export type LessonResult = { text: string; chosen: string; right: boolean }[];

/** The learner's submitted answers to a lesson, each marked right or wrong; null before they submit. */
export async function getLessonResult(userId: string, series: string, lesson: number): Promise<LessonResult | null> {
  const [submission] = await db
    .select({ answers: lessonSubmission.answers })
    .from(lessonSubmission)
    .where(
      and(eq(lessonSubmission.userId, userId), eq(lessonSubmission.series, series), eq(lessonSubmission.lesson, lesson)),
    );
  if (!submission) return null;
  const questions = await db
    .select({ text: question.text, options: question.options, answer: question.answer })
    .from(question)
    .where(and(eq(question.series, series), eq(question.kind, "lesson"), eq(question.lesson, lesson)))
    .orderBy(asc(question.position));
  return questions.map((item, index) => {
    const choice = submission.answers[index];
    return { text: item.text, chosen: item.options[choice] ?? "", right: choice === item.answer };
  });
}

export type ExamQuestion = { id: number; text: string; options: string[] };

/** An exam attempt's questions in the attempt's order, each with its options in the order shown to this learner. */
export async function getExamQuestions(items: ExamItem[]): Promise<ExamQuestion[]> {
  const ids = items.map((item) => item.question);
  if (ids.length === 0) return [];
  const rows = await db
    .select({ id: question.id, text: question.text, options: question.options })
    .from(question)
    .where(inArray(question.id, ids));
  const byId = new Map(rows.map((row) => [row.id, row]));
  return items.flatMap((item) => {
    const row = byId.get(item.question);
    return row ? [{ id: row.id, text: row.text, options: item.order.map((index) => row.options[index]) }] : [];
  });
}

/** An attempt's saved answers as positions in the order its options are shown, by question id. */
export function chosenPositions({ items, answers }: Pick<typeof examAttempt.$inferSelect, "items" | "answers">) {
  const chosen: Record<number, number> = {};
  for (const item of items) {
    const saved = answers[String(item.question)];
    if (saved !== undefined) chosen[item.question] = item.order.indexOf(saved);
  }
  return chosen;
}

/** The learner's attempt in progress, with the answers saved so far given as positions in the shown order. */
export async function getAttemptInProgress(userId: string, attemptId: number) {
  const [attempt] = await db
    .select()
    .from(examAttempt)
    .where(and(eq(examAttempt.id, attemptId), eq(examAttempt.userId, userId)));
  if (!attempt || attempt.submittedAt) return null;
  return { id: attempt.id, deadline: attempt.deadline, items: attempt.items, chosen: chosenPositions(attempt) };
}

/** The learner's last finished attempt: its score and the lessons of the questions they got wrong (not the answers). */
export async function getLastExamResult(userId: string, series: string) {
  const attempts = await db
    .select()
    .from(examAttempt)
    .where(and(eq(examAttempt.userId, userId), eq(examAttempt.series, series)));
  const last = attempts
    .filter((attempt) => attempt.submittedAt && attempt.correct !== null)
    .sort((a, b) => (b.submittedAt?.getTime() ?? 0) - (a.submittedAt?.getTime() ?? 0))[0];
  if (!last) return null;
  const ids = last.items.map((item) => item.question);
  const rows = await db
    .select({ id: question.id, answer: question.answer, lesson: question.lesson })
    .from(question)
    .where(inArray(question.id, ids));
  const wrongLessons = new Set(
    rows.filter((row) => last.answers[String(row.id)] !== row.answer).map((row) => row.lesson),
  );
  return { correct: last.correct ?? 0, total: ids.length, reviewLessons: [...wrongLessons].sort((a, b) => a - b) };
}

/** A passed series for its public congratulation page: the learner's current name, never their email. */
export async function getCompletion(code: string) {
  if (!/^[A-Za-z0-9_-]{16}$/.test(code)) return null;
  const [row] = await db
    .select({
      name: user.name,
      series: seriesCompletion.series,
      score: seriesCompletion.score,
      completedAt: seriesCompletion.completedAt,
    })
    .from(seriesCompletion)
    .innerJoin(user, eq(user.id, seriesCompletion.userId))
    .where(eq(seriesCompletion.id, code));
  return row ?? null;
}
