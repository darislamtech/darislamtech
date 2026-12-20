"use server";
// What a learner does on the Learn pages: submit a lesson's answers, start the final exam, save and submit its answers,
// and edit their profile. Every function here can be called with a direct POST, so each one reads the learner from the
// session and checks everything it is sent; nothing the browser says about who it is or what is open is trusted.
import { randomInt } from "node:crypto";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { db } from "@/db";
import { examAttempt, lessonSubmission, question, user, type ExamItem } from "@/db/schema";
import { getCourse } from "@/content/courses";
import { isAvatar } from "@/content/avatars";
import { getCurrentUser } from "@/lib/current-user";
import { EXAM_GRACE_SECONDS, EXAM_MINUTES, EXAM_QUESTIONS } from "./grading";
import { getCourseProgress, gradeAttempt } from "./progress";

export type ActionResult = { ok: true } | { ok: false; error: "signedOut" | "notAllowed" | "invalid" | "failed" };

const notAllowed: ActionResult = { ok: false, error: "notAllowed" };
const invalid: ActionResult = { ok: false, error: "invalid" };

/** Grades a lesson's answers and records them: once per lesson, and only for the lesson the learner has reached. */
export async function submitLessonAnswers(series: unknown, lesson: unknown, answers: unknown): Promise<ActionResult> {
  const learner = await getCurrentUser();
  if (!learner) return { ok: false, error: "signedOut" };
  const course = typeof series === "string" ? getCourse(series) : undefined;
  if (!course || !Number.isInteger(lesson) || !Array.isArray(answers)) return invalid;

  const progress = await getCourseProgress(learner.id, course, new Date());
  const status = progress.lessons.find((item) => item.number === lesson);
  if (status?.state !== "open") return notAllowed;

  const questions = await db
    .select({ options: question.options, answer: question.answer })
    .from(question)
    .where(and(eq(question.series, course.slug), eq(question.kind, "lesson"), eq(question.lesson, lesson as number)))
    .orderBy(asc(question.position));
  const valid =
    questions.length > 0 &&
    answers.length === questions.length &&
    answers.every((choice, index) => Number.isInteger(choice) && choice >= 0 && choice < questions[index].options.length);
  if (!valid) return invalid;

  const correct = questions.filter((item, index) => answers[index] === item.answer).length;
  // One submission per lesson: the unique index turns a second one (another tab, a double click) into a no-op.
  await db
    .insert(lessonSubmission)
    .values({ userId: learner.id, series: course.slug, lesson: lesson as number, answers: answers as number[], correct })
    .onConflictDoNothing();
  refresh();
  return { ok: true };
}

/** Shuffles a copy of the list (Fisher-Yates with a cryptographic random source). */
function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = randomInt(index + 1);
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

/**
 * Picks the exam's questions: one from each unit in turn (units in a random order), so every unit is covered, taking
 * the questions this learner hasn't seen in an earlier attempt first.
 */
function pickExamQuestions(bank: { id: number; unit: number | null }[], seen: Set<number>, count: number): number[] {
  const byUnit = new Map<number, { fresh: number[]; seen: number[] }>();
  for (const item of bank) {
    const group = byUnit.get(item.unit ?? 0) ?? { fresh: [], seen: [] };
    (seen.has(item.id) ? group.seen : group.fresh).push(item.id);
    byUnit.set(item.unit ?? 0, group);
  }
  const units = shuffle([...byUnit.values()]);
  const picked: number[] = [];
  for (const pool of ["fresh", "seen"] as const) {
    const queues = units.map((group) => shuffle(group[pool]));
    while (picked.length < count && queues.some((queue) => queue.length > 0)) {
      for (const queue of queues) {
        const next = queue.pop();
        if (next !== undefined && picked.length < count) picked.push(next);
      }
    }
  }
  return shuffle(picked);
}

/** Starts a final exam attempt when the learner may take one: every lesson done, not passed, no retake wait. */
export async function startExam(series: unknown): Promise<ActionResult> {
  const learner = await getCurrentUser();
  if (!learner) return { ok: false, error: "signedOut" };
  const course = typeof series === "string" ? getCourse(series) : undefined;
  if (!course) return invalid;

  const now = new Date();
  const progress = await getCourseProgress(learner.id, course, now);
  if (progress.exam.state !== "open") return notAllowed;

  const [bank, earlier] = await Promise.all([
    db
      .select({ id: question.id, unit: question.unit, options: question.options })
      .from(question)
      .where(and(eq(question.series, course.slug), eq(question.kind, "exam"))),
    db
      .select({ items: examAttempt.items })
      .from(examAttempt)
      .where(and(eq(examAttempt.userId, learner.id), eq(examAttempt.series, course.slug))),
  ]);
  if (bank.length === 0) return { ok: false, error: "failed" };

  const seen = new Set(earlier.flatMap((attempt) => attempt.items.map((item) => item.question)));
  const optionCount = new Map(bank.map((item) => [item.id, item.options.length]));
  const items: ExamItem[] = pickExamQuestions(bank, seen, EXAM_QUESTIONS).map((id) => ({
    question: id,
    order: shuffle([...Array(optionCount.get(id) ?? 0).keys()]),
  }));

  // The partial unique index allows one attempt in progress: a second "start" at the same moment inserts nothing.
  await db
    .insert(examAttempt)
    .values({
      userId: learner.id,
      series: course.slug,
      items,
      startedAt: now,
      deadline: new Date(now.getTime() + EXAM_MINUTES * 60_000),
    })
    .onConflictDoNothing();
  refresh();
  return { ok: true };
}

/** The learner's attempt in progress with this id, while its time (and grace) lasts; null otherwise. */
async function openAttempt(learnerId: string, attemptId: unknown) {
  if (!Number.isInteger(attemptId)) return null;
  const [attempt] = await db
    .select()
    .from(examAttempt)
    .where(
      and(eq(examAttempt.id, attemptId as number), eq(examAttempt.userId, learnerId), isNull(examAttempt.submittedAt)),
    );
  if (!attempt) return null;
  const closesAt = attempt.deadline.getTime() + EXAM_GRACE_SECONDS * 1000;
  return Date.now() <= closesAt ? attempt : null;
}

/**
 * Saves one answer of an exam in progress, as the learner picks it, so a dropped connection or a closed tab loses
 * nothing. `choice` is the position of the option as shown; it is stored as the option's own index.
 */
export async function saveExamAnswer(attemptId: unknown, questionId: unknown, choice: unknown): Promise<ActionResult> {
  const learner = await getCurrentUser();
  if (!learner) return { ok: false, error: "signedOut" };
  const attempt = await openAttempt(learner.id, attemptId);
  if (!attempt) return notAllowed;
  const item = attempt.items.find((entry) => entry.question === questionId);
  if (!item || !Number.isInteger(choice) || (choice as number) < 0 || (choice as number) >= item.order.length) {
    return invalid;
  }
  const value = JSON.stringify({ [String(item.question)]: item.order[choice as number] });
  await db
    .update(examAttempt)
    .set({ answers: sql`${examAttempt.answers} || ${value}::jsonb` })
    .where(and(eq(examAttempt.id, attempt.id), isNull(examAttempt.submittedAt)));
  return { ok: true };
}

/** Submits an exam attempt: grades it on the server from the saved answers. */
export async function submitExam(attemptId: unknown): Promise<ActionResult> {
  const learner = await getCurrentUser();
  if (!learner) return { ok: false, error: "signedOut" };
  const attempt = await openAttempt(learner.id, attemptId);
  if (attempt) await gradeAttempt(attempt.id, new Date());
  // An attempt whose time already ran out is closed when the page reads the progress again.
  refresh();
  return { ok: true };
}

const NAME_MAX = 60;

/** Updates the learner's name (shown on their congratulation) and the avatar they picked from ours. */
export async function updateProfile(name: unknown, avatar: unknown): Promise<ActionResult> {
  const learner = await getCurrentUser();
  if (!learner) return { ok: false, error: "signedOut" };
  const trimmed = typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";
  if (trimmed.length === 0 || trimmed.length > NAME_MAX) return invalid;
  if (avatar !== null && !isAvatar(avatar)) return invalid;
  await db.update(user).set({ name: trimmed, avatar }).where(eq(user.id, learner.id));
  refresh();
  return { ok: true };
}
