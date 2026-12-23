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

/** How far back "new" and "active" look, and how long a learner sends nothing before they count as stopped. */
export const RECENT_DAYS = 7;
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
  /**
   * Learners whose last lesson this is, with nothing sent for `RECENT_DAYS` days; null until the next lesson has been out
   * that long, because until then nobody had the time to go on, or when there is no next lesson.
   */
  stoppedAfter: number | null;
};

export type HardQuestion = {
  id: number;
  text: string;
  lesson: number;
  answers: number;
  /** Share of wrong answers, 0 to 1. */
  wrongShare: number;
  /** The wrong option picked most. */
  commonMistake: string;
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

/** The moment `RECENT_DAYS` days before `now`. */
const recentStart = (now: Date) => new Date(now.getTime() - RECENT_DAYS * 86_400_000);
const timestamp = (date: Date) => sql`${date.toISOString()}::timestamptz`;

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
  const since = timestamp(recentStart(now));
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
  const since = recentStart(now);
  const [[totals], perLesson, stopped, lessonAnswers, examAnswers] = await Promise.all([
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
    // The last lesson each learner sent, for those who sent none since. Lessons open in order, so it is the highest number.
    rows<{ lesson: number; learners: number }>(sql`
      with learner as ${learners}, latest as (
        select max(${lessonSubmission.lesson}) as lesson, max(${lessonSubmission.submittedAt}) as sent
        from ${lessonSubmission} join learner on learner.id = ${lessonSubmission.userId}
        where ${lessonSubmission.series} = ${course.slug} group by ${lessonSubmission.userId}
      )
      select lesson as "lesson", count(*)::int as "learners" from latest where sent < ${timestamp(since)} group by 1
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
    // Each learner's first answer to a question. A question left empty isn't an answer: the time may have run out first.
    rows<AnswerCount>(sql`
      with learner as ${learners}, first_answer as (
        select distinct on (${examAttempt.userId}, item->>'question')
          (item->>'question')::int as id, (${examAttempt.answers}->>(item->>'question'))::int as choice
        from ${examAttempt} join learner on learner.id = ${examAttempt.userId}
        cross join lateral jsonb_array_elements(${examAttempt.items}) as item
        where ${examAttempt.series} = ${course.slug} and ${examAttempt.submittedAt} is not null
          and ${examAttempt.answers}->>(item->>'question') is not null
        order by ${examAttempt.userId}, item->>'question', ${examAttempt.submittedAt}
      )
      select id as "id", choice as "choice", count(*)::int as "count" from first_answer group by 1, 2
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
  const stoppedAt = new Map(stopped.map((row) => [row.lesson, row.learners]));
  const lessons = course.lessons
    .filter((lesson) => isPublished(lesson, now))
    .map((lesson, index, out): LessonStats => {
      const next = out[index + 1];
      return {
        number: lesson.number,
        answered: byLesson.get(lesson.number)?.answered ?? 0,
        averageCorrect: byLesson.get(lesson.number)?.averageCorrect ?? null,
        stoppedAfter: next && isPublished(next, since) ? (stoppedAt.get(lesson.number) ?? 0) : null,
      };
    });

  return {
    ...totals,
    lessons,
    hardLessonQuestions: hardest(questions, lessonAnswers),
    hardExamQuestions: hardest(questions, examAnswers),
  };
}

type AnswerCount = { id: number; choice: number; count: number };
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
      const [common] = picks.filter((pick) => pick.choice !== item.answer).sort((a, b) => b.count - a.count);
      return [
        {
          id: item.id,
          text: item.text,
          lesson: item.lesson,
          answers,
          wrongShare: 1 - right / answers,
          commonMistake: item.options[common.choice] ?? "",
        },
      ];
    })
    .sort((a, b) => b.wrongShare - a.wrongShare || b.answers - a.answers)
    .slice(0, HARDEST_SHOWN);
}
