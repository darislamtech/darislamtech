// How a series is graded (owner's decisions, 2026-12-20). Plain functions, shared by the server (which grades) and the
// pages (which show the numbers).

/** Each lesson has three questions; the learner answers them once. */
export const QUESTIONS_PER_LESSON = 3;
/** All the lesson questions together are worth 40 of the series' 100 points, the final exam 60. */
export const LESSONS_WEIGHT = 40;
export const EXAM_WEIGHT = 60;
/** A series is passed with 75 points or more, counted on the total (lessons + exam). */
export const PASS_MARK = 75;
/** The final exam: 50 questions from the bank, one hour, a retake 24 hours after a failed attempt. */
export const EXAM_QUESTIONS = 50;
export const EXAM_MINUTES = 60;
export const RETAKE_HOURS = 24;
/** Answers that reach the server this long after the exam's time is up still count (a slow connection). */
export const EXAM_GRACE_SECONDS = 30;

/** Points earned from the lesson questions, out of `LESSONS_WEIGHT`. */
export function lessonsPoints(correctAnswers: number, lessonCount: number): number {
  const total = lessonCount * QUESTIONS_PER_LESSON;
  return total === 0 ? 0 : (correctAnswers / total) * LESSONS_WEIGHT;
}

/** Points earned from the best exam attempt, out of `EXAM_WEIGHT`. */
export function examPoints(bestCorrect: number | null): number {
  return bestCorrect === null ? 0 : (bestCorrect / EXAM_QUESTIONS) * EXAM_WEIGHT;
}

/**
 * Points for display, to one decimal place, rounded down: 74.96 shows as 74.9, never as a passing 75 it is not.
 */
export function displayPoints(points: number): number {
  return Math.floor(points * 10 + 1e-9) / 10;
}

export function passed(totalPoints: number): boolean {
  return totalPoints >= PASS_MARK;
}
