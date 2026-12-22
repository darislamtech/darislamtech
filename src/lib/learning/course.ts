// Plain helpers about a course's lessons, shared by the server and the pages.
import type { Course, CourseLesson, CourseVideo } from "@/content/types";

/** A lesson or an introduction can be watched once its video is public on YouTube: it has one and its time has passed. */
export function isPublished(video: Partial<CourseVideo>, now: Date): boolean {
  if (!video.youtubeId) return false;
  return !video.publishAt || new Date(video.publishAt) <= now;
}

export function findLesson(course: Course, number: number): CourseLesson | undefined {
  return course.lessons.find((lesson) => lesson.number === number);
}

/** The lesson number from the page address (`/learn/aqeedah/7`), or null when it isn't a whole number. */
export function parseLessonNumber(value: string): number | null {
  return /^[1-9]\d{0,2}$/.test(value) ? Number(value) : null;
}
