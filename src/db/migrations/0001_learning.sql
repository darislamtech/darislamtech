CREATE TABLE "exam_attempt" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"series" text NOT NULL,
	"items" jsonb NOT NULL,
	"answers" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deadline" timestamp with time zone NOT NULL,
	"submitted_at" timestamp with time zone,
	"correct" integer
);
--> statement-breakpoint
CREATE TABLE "lesson_submission" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"series" text NOT NULL,
	"lesson" integer NOT NULL,
	"answers" jsonb NOT NULL,
	"correct" integer NOT NULL,
	"submitted_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "question" (
	"id" serial PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"series" text NOT NULL,
	"kind" text NOT NULL,
	"lesson" integer NOT NULL,
	"unit" integer,
	"position" integer NOT NULL,
	"text" text NOT NULL,
	"options" jsonb NOT NULL,
	"answer" integer NOT NULL,
	CONSTRAINT "question_key_unique" UNIQUE("key")
);
--> statement-breakpoint
CREATE TABLE "series_completion" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"series" text NOT NULL,
	"score" integer NOT NULL,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "avatar" text;--> statement-breakpoint
ALTER TABLE "exam_attempt" ADD CONSTRAINT "exam_attempt_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lesson_submission" ADD CONSTRAINT "lesson_submission_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "series_completion" ADD CONSTRAINT "series_completion_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "exam_attempt_user_series_idx" ON "exam_attempt" USING btree ("user_id","series");--> statement-breakpoint
CREATE UNIQUE INDEX "exam_attempt_one_open_idx" ON "exam_attempt" USING btree ("user_id","series") WHERE "exam_attempt"."submitted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "lesson_submission_once_idx" ON "lesson_submission" USING btree ("user_id","series","lesson");--> statement-breakpoint
CREATE INDEX "question_series_kind_idx" ON "question" USING btree ("series","kind","lesson");--> statement-breakpoint
CREATE UNIQUE INDEX "series_completion_once_idx" ON "series_completion" USING btree ("user_id","series");