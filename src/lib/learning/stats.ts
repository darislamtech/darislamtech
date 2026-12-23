// The numbers behind the owner's dashboard: how many learners there are, how far they get in a series, and which
// questions they get wrong. Totals only: no name, email or id leaves this file. The owner's own accounts aren't counted,
// so trying out a lesson doesn't change them. Accounts whose email isn't confirmed aren't counted either.
import "server-only";
import { sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { examAttempt, lessonSubmission, question, seriesCompletion, user } from "@/db/schema";
import type { Course } from "@/content/types";
import { OWNER_EMAILS } from "@/lib/owner";
import { isPublished } from "./course";

const RECENT_DAYS = 7;
/** A question shows among the hardest once this many learners answered it: below that, one mistake looks like a trend. */
export const MIN_ANSWERS = 5;
const HARDEST_SHOWN = 5;

export type LearnerTotals = {
  accounts: number;
  /** Accounts made in the last `RECENT_DAYS` days. */
  newAccounts: number;
  /** Learners who sent a lesson or an exam in the last `RECENT_DAYS` days. */
  active: number;
};

export type LessonStats = {
  number: number;
  answered: number;
  /** Right answers out of 3, on average; null while nobody answered. */
  averageCorrect: number | null;
  /** Learners who answered this lesson and not the next, though the next is out; null when it isn't out or there is none. */
  stoppedAfter: number | null;
};

export type HardQuestion = {
  id: number;
  text: string;
  lesson: number;
  answers: number;
  /** Share of wrong answers, 0 to 1. An exam question left empty counts as wrong. */
  wrongShare: number;
  /** The wrong option picked most; null when the mistakes were only empty answers. */
  commonMistake: string | null;
};

export type CourseStats = {
  started: number;
  finishedLessons: number;
  tookExam: number;
  passed: number;
  /** Lessons that are out, in order. */
  lessons: LessonStats[];
  hardLessonQuestions: HardQuestion[];
  hardExamQuestions: HardQuestion[];
};

async function rows<Row>(query: SQL): Promise<Row[]> {
  return (await db.execute(query)).rows as Row[];
}

/** The learners who count: a confirmed email, and not the owner. */
const learners = sql`(
  select ${user.id} as id, ${user.createdAt} as created_at from ${user}
  where ${user.emailVerified}
    and not (lower(${user.email}) = any(${sql.param(OWNER_EMAILS)}::text[]))
)`;

export async function getLearnerTotals(now: Date): Promise<LearnerTotals> {
  const since = sql`${new Date(now.getTime() - RECENT_DAYS * 86_400_000).toISOString()}::timestamptz`;
  const [totals] = await rows<LearnerTotals>(sql`
    with learner as ${learners}
    select
      (select count(*)::int from learner) as "accounts",
      (select count(*)::int from learner where created_at >= ${since}) as "newAccounts",
      (select count(*)::int from learner where
        exists (select 1 from ${lessonSubmission} where ${lessonSubmission.userId} = learner.id and ${lessonSubmission.submittedAt} >= ${since})
        or exists (select 1 from ${examAttempt} where ${examAttempt.userId} = learner.id and ${examAttempt.submittedAt} >= ${since})
      ) as "active"
  `);
  return totals;
}

export async function getCourseStats(course: Course, now: Date): Promise<CourseStats> {
  const [[totals], perLesson, lessonAnswers, examAnswers] = await Promise.all([
    rows<Pick<CourseStats, "started" | "finishedLessons" | "tookExam" | "passed">>(sql`
      with learner as ${learners}, done as (
        select ${lessonSubmission.userId} as id, count(*) as lessons from ${lessonSubmission}
        join learner on learner.id = ${lessonSubmission.userId}
        where ${lessonSubmission.series} = ${course.slug} group by 1
      )
      select
        (select count(*)::int from done) as "started",
        (select count(*)::int from done where lessons >= ${course.lessons.length}) as "finishedLessons",
        (select count(distinct ${examAttempt.userId})::int from ${examAttempt}
          join learner on learner.id = ${examAttempt.userId}
          where ${examAttempt.series} = ${course.slug} and ${examAttempt.submittedAt} is not null) as "tookExam",
        (select count(*)::int from ${seriesCompletion}
          join learner on learner.id = ${seriesCompletion.userId}
          where ${seriesCompletion.series} = ${course.slug}) as "passed"
    `),
    rows<{ lesson: number; answered: number; averageCorrect: number }>(sql`
      with learner as ${learners}
      select ${lessonSubmission.lesson} as "lesson", count(*)::int as "answered",
        avg(${lessonSubmission.correct})::float as "averageCorrect"
      from ${lessonSubmission} join learner on learner.id = ${lessonSubmission.userId}
      where ${lessonSubmission.series} = ${course.slug} group by 1
    `),
    // Each answer is the picked option's index, in the order of the lesson's questions (`position` counts from 1).
    rows<AnswerCount>(sql`
      with learner as ${learners}
      select ${question.id} as "id", picked.choice::int as "choice", count(*)::int as "count"
      from ${lessonSubmission} join learner on learner.id = ${lessonSubmission.userId}
      cross join lateral jsonb_array_elements_text(${lessonSubmission.answers}) with ordinality as picked(choice, place)
      join ${question} on ${question.series} = ${lessonSubmission.series} and ${question.kind} = 'lesson'
        and ${question.lesson} = ${lessonSubmission.lesson} and ${question.position} = picked.place
      where ${lessonSubmission.series} = ${course.slug} group by 1, 2
    `),
    rows<AnswerCount>(sql`
      with learner as ${learners}
      select (item->>'question')::int as "id", (${examAttempt.answers}->>(item->>'question'))::int as "choice",
        count(*)::int as "count"
      from ${examAttempt} join learner on learner.id = ${examAttempt.userId}
      cross join lateral jsonb_array_elements(${examAttempt.items}) as item
      where ${examAttempt.series} = ${course.slug} and ${examAttempt.submittedAt} is not null group by 1, 2
    `),
  ]);

  const questions = await db
    .select({
      id: question.id,
      text: question.text,
      lesson: question.lesson,
      options: question.options,
      answer: question.answer,
    })
    .from(question)
    .where(sql`${question.series} = ${course.slug}`);

  const byLesson = new Map(perLesson.map((row) => [row.lesson, row]));
  const answered = (number: number) => byLesson.get(number)?.answered ?? 0;
  const lessons = course.lessons
    .filter((lesson) => isPublished(lesson, now))
    .map((lesson, index, out): LessonStats => {
      const next = out[index + 1];
      return {
        number: lesson.number,
        answered: answered(lesson.number),
        averageCorrect: byLesson.get(lesson.number)?.averageCorrect ?? null,
        stoppedAfter: next ? Math.max(0, answered(lesson.number) - answered(next.number)) : null,
      };
    });

  return {
    ...totals,
    lessons,
    hardLessonQuestions: hardest(questions, lessonAnswers),
    hardExamQuestions: hardest(questions, examAnswers),
  };
}

type AnswerCount = { id: number; choice: number | null; count: number };
type FullQuestion = { id: number; text: string; lesson: number; options: string[]; answer: number };

/** The questions with the largest share of wrong answers, among those with enough answers and at least one mistake. */
function hardest(questions: FullQuestion[], counts: AnswerCount[]): HardQuestion[] {
  const byQuestion = Map.groupBy(counts, (row) => row.id);
  return questions
    .flatMap((item): HardQuestion[] => {
      const picks = byQuestion.get(item.id) ?? [];
      const answers = picks.reduce((sum, pick) => sum + pick.count, 0);
      const right = picks.find((pick) => pick.choice === item.answer)?.count ?? 0;
      if (answers < MIN_ANSWERS || right === answers) return [];
      const mistakes = picks.filter((pick) => pick.choice !== null && pick.choice !== item.answer);
      const common = mistakes.sort((a, b) => b.count - a.count)[0];
      return [
        {
          id: item.id,
          text: item.text,
          lesson: item.lesson,
          answers,
          wrongShare: 1 - right / answers,
          commonMistake: common?.choice != null ? (item.options[common.choice] ?? null) : null,
        },
      ];
    })
    .sort((a, b) => b.wrongShare - a.wrongShare || b.answers - a.answers)
    .slice(0, HARDEST_SHOWN);
}
