// Plain helpers about a course's lessons, shared by the server and the pages.
import type { Course, CourseLesson } from "@/content/types";

/** A lesson is open to watch once its video is public on YouTube: it has a video and its scheduled time has passed. */
export function isPublished(lesson: CourseLesson, now: Date): boolean {
  if (!lesson.youtubeId) return false;
  return !lesson.publishAt || new Date(lesson.publishAt) <= now;
}

export function findLesson(course: Course, number: number): CourseLesson | undefined {
  return course.lessons.find((lesson) => lesson.number === number);
}

/** The lesson number from the page address (`/learn/aqeedah/7`), or null when it isn't a whole number. */
export function parseLessonNumber(value: string): number | null {
  return /^[1-9]\d{0,2}$/.test(value) ? Number(value) : null;
}
