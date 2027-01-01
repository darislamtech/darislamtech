// Loads a series' questions into the database: `npm run db:seed-questions -- <series> <file.json>`.
// The file stays outside the repository (it holds the answers, and the repository is public); for each series it
// is استوديو الفيديوهات/src/zad/quiz/<series>.json (aqeedah.json, tarbiyah.json).
// Shape: { lessons: { "1": [q, q, q], ... }, final: [q, ...] }, where
// q = { q, options: string[], answer: number } and final questions also carry `lesson` and `unit`.
// Safe to run again: each question is matched by its key and updated in place, so learners' answers keep pointing at
// it. Uses DATABASE_URL from .env.local (locally the Neon `dev` branch); production only with the owner's approval.
// Prints counts only, never a question or an answer.
import { readFileSync } from "node:fs";
import pg from "pg";

const [series, file] = process.argv.slice(2);
if (!series || !file) {
  console.error("Usage: npm run db:seed-questions -- <series> <file.json>");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set (.env.local).");
  process.exit(1);
}

const data = JSON.parse(readFileSync(file, "utf8"));

function check(question, where) {
  const ok =
    typeof question.q === "string" &&
    question.q.trim() !== "" &&
    Array.isArray(question.options) &&
    question.options.length >= 2 &&
    question.options.every((option) => typeof option === "string" && option.trim() !== "") &&
    Number.isInteger(question.answer) &&
    question.answer >= 0 &&
    question.answer < question.options.length;
  if (!ok) throw new Error(`Malformed question at ${where}`);
}

const rows = [];
for (const [lesson, questions] of Object.entries(data.lessons ?? {})) {
  if (!Array.isArray(questions) || questions.length !== 3) throw new Error(`Lesson ${lesson} must have 3 questions`);
  questions.forEach((question, index) => {
    check(question, `lesson ${lesson} #${index + 1}`);
    rows.push({
      key: `${series}:lesson:${lesson}:${index + 1}`,
      kind: "lesson",
      lesson: Number(lesson),
      unit: null,
      position: index + 1,
      question,
    });
  });
}
(data.final ?? []).forEach((question, index) => {
  check(question, `final #${index + 1}`);
  if (!Number.isInteger(question.lesson) || !Number.isInteger(question.unit)) {
    throw new Error(`Final question #${index + 1} needs its lesson and unit`);
  }
  rows.push({
    key: `${series}:exam:${index + 1}`,
    kind: "exam",
    lesson: question.lesson,
    unit: question.unit,
    position: index + 1,
    question,
  });
});

// With sslmode=verify-full, so the certificate stays checked after pg 9: a copy of src/db/ssl.ts.
const url = process.env.DATABASE_URL.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query("BEGIN");
  for (const row of rows) {
    await client.query(
      `INSERT INTO question (key, series, kind, lesson, unit, position, text, options, answer)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (key) DO UPDATE SET lesson = EXCLUDED.lesson, unit = EXCLUDED.unit, position = EXCLUDED.position,
         text = EXCLUDED.text, options = EXCLUDED.options, answer = EXCLUDED.answer`,
      [
        row.key,
        series,
        row.kind,
        row.lesson,
        row.unit,
        row.position,
        row.question.q,
        JSON.stringify(row.question.options),
        row.question.answer,
      ],
    );
  }
  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  await client.end();
}

const lessons = rows.filter((row) => row.kind === "lesson").length;
console.log(`${series}: ${lessons} lesson questions and ${rows.length - lessons} exam questions loaded.`);
