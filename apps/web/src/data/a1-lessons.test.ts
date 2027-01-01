import { describe, expect, it } from "vitest";
import { a1Lessons } from "./a1-lessons";
import { a1CourseUnits } from "./a1-course-outline";

describe("interactive A1 lesson content", () => {
  it("contains twelve unique lessons across six units", () => {
    expect(a1Lessons).toHaveLength(12);
    expect(a1CourseUnits).toHaveLength(6);
    expect(a1CourseUnits.flatMap((unit) => unit.lessons)).toHaveLength(12);
    expect(new Set(a1Lessons.map((lesson) => lesson.id)).size).toBe(12);
    expect(new Set(a1CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id))).size).toBe(12);
  });

  it("provides complete A1 lesson sections and four supported exercises per lesson", () => {
    for (const lesson of a1Lessons) {
      expect(lesson.level).toBe("A1");
      expect(lesson.objective.length).toBeGreaterThan(20);
      expect(lesson.dialogue.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(4);
      expect(lesson.explanation.length).toBeGreaterThanOrEqual(2);
      expect(lesson.exercises).toHaveLength(4);
    }
  });

  it("keeps all exercise answer keys internally consistent", () => {
    for (const lesson of a1Lessons) {
      for (const exercise of lesson.exercises) {
        if (exercise.type === "multiple_choice") {
          expect(exercise.options.some((option) => option.id === exercise.correctOptionId)).toBe(true);
        }
        if (exercise.type === "matching") {
          expect(new Set(exercise.pairs.map((pair) => pair.id)).size).toBe(exercise.pairs.length);
        }
        if (exercise.type === "sentence_order") {
          expect(exercise.correctOrder).toHaveLength(exercise.tokens.length);
          expect(exercise.correctOrder.every((id) => exercise.tokens.some((token) => token.id === id))).toBe(true);
        }
      }
    }
  });

  it("maps every lesson to a statically generated course route", () => {
    const routeIds = a1CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id));
    expect(new Set(routeIds)).toEqual(new Set(a1Lessons.map((lesson) => lesson.id)));
    for (const unit of a1CourseUnits) {
      for (const lesson of unit.lessons) {
        expect(lesson.href).toBe("/learn/german/a1/lesson/" + lesson.id);
      }
    }
  });
});
