// A learner's progress in a course, read from the database on the server: which lessons are done, open, locked or
// still to come, the points so far, and where the final exam stands. Also finishes exam attempts whose time ran out
// and records a passed series, so every page that reads progress sees the same, settled state.
import "server-only";
import { randomBytes } from "node:crypto";
import { and, eq, inArray, isNull, lt } from "drizzle-orm";
import { db } from "@/db";
import { examAttempt, lessonSubmission, question, seriesCompletion } from "@/db/schema";
import type { Course } from "@/content/types";
import { isPublished } from "./course";
import {
  EXAM_GRACE_SECONDS,
  RETAKE_HOURS,
  examPoints,
  lessonsPoints,
  passed as isPassing,
} from "./grading";

export type LessonState = "done" | "open" | "locked" | "soon";

export type LessonStatus = {
  number: number;
  state: LessonState;
  /** Right answers out of 3, once the lesson is done. */
  correct: number | null;
  /** When a scheduled lesson opens (ISO), while it is «قريبًا». */
  publishAt: string | null;
};

export type ExamStatus =
  /** Opens once every lesson is done. */
  | { state: "locked" }
  | { state: "open" }
  | { state: "inProgress"; attemptId: number }
  /** Failed: the next attempt opens at `retakeAt`. */
  | { state: "waiting"; retakeAt: Date }
  /** Passed: no more attempts. */
  | { state: "passed" };

export type CourseProgress = {
  signedIn: boolean;
  lessons: LessonStatus[];
  doneCount: number;
  /** The lesson to continue from: the first open lesson not done yet. */
  nextLesson: number | null;
  lessonsPoints: number;
  examPoints: number;
  total: number;
  passed: boolean;
  exam: ExamStatus & { attempts: number; bestCorrect: number | null };
  /** The code of the learner's congratulation page, once they passed. */
  completionId: string | null;
};

/** Lesson states for a visitor who isn't signed in: lesson 1 is open to watch; the rest need an account. */
function visitorLessons(course: Course, now: Date): LessonStatus[] {
  return course.lessons.map((lesson) => ({
    number: lesson.number,
    state: !isPublished(lesson, now) ? "soon" : lesson.number === course.lessons[0].number ? "open" : "locked",
    correct: null,
    publishAt: lesson.publishAt ?? null,
  }));
}

export async function getCourseProgress(userId: string | null, course: Course, now: Date): Promise<CourseProgress> {
  if (!userId) {
    return {
      signedIn: false,
      lessons: visitorLessons(course, now),
      doneCount: 0,
      nextLesson: null,
      lessonsPoints: 0,
      examPoints: 0,
      total: 0,
      passed: false,
      exam: { state: "locked", attempts: 0, bestCorrect: null },
      completionId: null,
    };
  }

  await finishExpiredAttempts(userId, course.slug, now);

  const [submissions, attempts, completion] = await Promise.all([
    db
      .select({ lesson: lessonSubmission.lesson, correct: lessonSubmission.correct })
      .from(lessonSubmission)
      .where(and(eq(lessonSubmission.userId, userId), eq(lessonSubmission.series, course.slug))),
    db
      .select({
        id: examAttempt.id,
        submittedAt: examAttempt.submittedAt,
        correct: examAttempt.correct,
      })
      .from(examAttempt)
      .where(and(eq(examAttempt.userId, userId), eq(examAttempt.series, course.slug))),
    db
      .select({ id: seriesCompletion.id })
      .from(seriesCompletion)
      .where(and(eq(seriesCompletion.userId, userId), eq(seriesCompletion.series, course.slug))),
  ]);

  const correctByLesson = new Map(submissions.map((row) => [row.lesson, row.correct]));
  const lessons: LessonStatus[] = [];
  let previousDone = true;
  for (const lesson of course.lessons) {
    const correct = correctByLesson.get(lesson.number) ?? null;
    const state: LessonState =
      correct !== null ? "done" : !isPublished(lesson, now) ? "soon" : previousDone ? "open" : "locked";
    lessons.push({ number: lesson.number, state, correct, publishAt: lesson.publishAt ?? null });
    previousDone = correct !== null;
  }

  const doneCount = lessons.filter((lesson) => lesson.state === "done").length;
  const correctAnswers = submissions.reduce((sum, row) => sum + row.correct, 0);
  const lessonPart = lessonsPoints(correctAnswers, course.lessons.length);

  const finished = attempts.filter((attempt) => attempt.submittedAt !== null && attempt.correct !== null);
  const bestCorrect = finished.length === 0 ? null : Math.max(...finished.map((attempt) => attempt.correct ?? 0));
  const examPart = examPoints(bestCorrect);
  const total = lessonPart + examPart;
  const hasPassed = isPassing(total);

  let completionId = completion[0]?.id ?? null;
  if (hasPassed && !completionId) completionId = await recordCompletion(userId, course.slug, total);

  const inProgress = attempts.find((attempt) => attempt.submittedAt === null);
  const lastFinished = finished.reduce<Date | null>(
    (latest, attempt) => (attempt.submittedAt && (!latest || attempt.submittedAt > latest) ? attempt.submittedAt : latest),
    null,
  );
  const retakeAt = lastFinished ? new Date(lastFinished.getTime() + RETAKE_HOURS * 3_600_000) : null;

  const examState: ExamStatus = hasPassed
    ? { state: "passed" }
    : doneCount < course.lessons.length
      ? { state: "locked" }
      : inProgress
        ? { state: "inProgress", attemptId: inProgress.id }
        : retakeAt && retakeAt > now
          ? { state: "waiting", retakeAt }
          : { state: "open" };

  return {
    signedIn: true,
    lessons,
    doneCount,
    nextLesson: lessons.find((lesson) => lesson.state === "open")?.number ?? null,
    lessonsPoints: lessonPart,
    examPoints: examPart,
    total,
    passed: hasPassed,
    exam: { ...examState, attempts: attempts.length, bestCorrect },
    completionId,
  };
}

/** Grades an exam attempt from its saved answers and closes it at `submittedAt`. Does nothing if it is already closed. */
export async function gradeAttempt(attemptId: number, submittedAt: Date): Promise<void> {
  const [attempt] = await db.select().from(examAttempt).where(eq(examAttempt.id, attemptId));
  if (!attempt || attempt.submittedAt) return;
  const ids = attempt.items.map((item) => item.question);
  const answers = await db.select({ id: question.id, answer: question.answer }).from(question).where(inArray(question.id, ids));
  const right = new Map(answers.map((row) => [row.id, row.answer]));
  const correct = ids.filter((id) => attempt.answers[String(id)] === right.get(id)).length;
  // Only an attempt still open is closed, so two requests finishing it at once grade it once.
  await db
    .update(examAttempt)
    .set({ submittedAt, correct })
    .where(and(eq(examAttempt.id, attemptId), isNull(examAttempt.submittedAt)));
}

/** Closes the learner's attempts whose hour (and grace) ran out while they were away, with the answers they saved. */
async function finishExpiredAttempts(userId: string, series: string, now: Date): Promise<void> {
  const cutoff = new Date(now.getTime() - EXAM_GRACE_SECONDS * 1000);
  const expired = await db
    .select({ id: examAttempt.id, deadline: examAttempt.deadline })
    .from(examAttempt)
    .where(
      and(
        eq(examAttempt.userId, userId),
        eq(examAttempt.series, series),
        isNull(examAttempt.submittedAt),
        lt(examAttempt.deadline, cutoff),
      ),
    );
  for (const attempt of expired) await gradeAttempt(attempt.id, attempt.deadline);
}

/** Records a passed series with a random code for its congratulation link; returns the code. */
async function recordCompletion(userId: string, series: string, total: number): Promise<string> {
  const [row] = await db
    .insert(seriesCompletion)
    .values({ id: randomBytes(12).toString("base64url"), userId, series, score: Math.floor(total) })
    .onConflictDoNothing()
    .returning({ id: seriesCompletion.id });
  if (row) return row.id;
  // Another request recorded it first.
  const [existing] = await db
    .select({ id: seriesCompletion.id })
    .from(seriesCompletion)
    .where(and(eq(seriesCompletion.userId, userId), eq(seriesCompletion.series, series)));
  return existing.id;
}
