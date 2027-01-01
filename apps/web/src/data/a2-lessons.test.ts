import { describe, expect, it } from "vitest";
import { a2Lessons } from "./a2-lessons";
import { a2CourseUnits } from "./a2-course-outline";

describe("interactive A2 lesson content", () => {
  it("contains twelve unique lessons across six units", () => {
    expect(a2Lessons).toHaveLength(12);
    expect(a2CourseUnits).toHaveLength(6);
    expect(a2CourseUnits.flatMap((unit) => unit.lessons)).toHaveLength(12);
    expect(new Set(a2Lessons.map((lesson) => lesson.id)).size).toBe(12);
    expect(new Set(a2CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id))).size).toBe(12);
  });

  it("provides complete A2 lesson sections and four supported exercises per lesson", () => {
    for (const lesson of a2Lessons) {
      expect(lesson.level).toBe("A2");
      expect(lesson.objective.length).toBeGreaterThan(20);
      expect(lesson.dialogue.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(4);
      expect(lesson.explanation.length).toBeGreaterThanOrEqual(2);
      expect(lesson.exercises).toHaveLength(4);
    }
  });

  it("keeps all exercise answer keys internally consistent", () => {
    for (const lesson of a2Lessons) {
      for (const exercise of lesson.exercises) {
        if (exercise.type === "multiple_choice") {
          expect(exercise.options.some((option) => option.id === exercise.correctOptionId)).toBe(true);
        }
        if (exercise.type === "matching") {
          expect(new Set(exercise.pairs.map((pair) => pair.id)).size).toBe(exercise.pairs.length);
        }
        if (exercise.type === "sentence_order") {
          expect(exercise.correctOrder).toHaveLength(exercise.tokens.length);
          expect(new Set(exercise.tokens.map((token) => token.id)).size).toBe(exercise.tokens.length);
          expect(new Set(exercise.correctOrder).size).toBe(exercise.correctOrder.length);
          expect(exercise.correctOrder.every((id) => exercise.tokens.some((token) => token.id === id))).toBe(true);
        }
      }
    }
  });

  it("maps every lesson to a statically generated course route", () => {
    const routeIds = a2CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id));
    expect(new Set(routeIds)).toEqual(new Set(a2Lessons.map((lesson) => lesson.id)));
    for (const unit of a2CourseUnits) {
      for (const lesson of unit.lessons) {
        expect(lesson.href).toBe("/learn/german/a2/lesson/" + lesson.id);
      }
    }
  });
});
