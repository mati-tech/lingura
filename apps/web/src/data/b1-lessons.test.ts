import { describe, expect, it } from "vitest";
import { b1Lessons } from "./b1-lessons";
import { b1CourseUnits } from "./b1-course-outline";

describe("interactive B1 lesson content", () => {
  it("contains twelve unique lessons across six units", () => {
    expect(b1Lessons).toHaveLength(12);
    expect(b1CourseUnits).toHaveLength(6);
    expect(b1CourseUnits.flatMap((unit) => unit.lessons)).toHaveLength(12);
    expect(new Set(b1Lessons.map((lesson) => lesson.id)).size).toBe(12);
    expect(new Set(b1CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id))).size).toBe(12);
  });

  it("provides complete B1 lesson sections and four supported exercises per lesson", () => {
    for (const lesson of b1Lessons) {
      expect(lesson.level).toBe("B1");
      expect(lesson.objective.length).toBeGreaterThan(20);
      expect(lesson.dialogue.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(4);
      expect(lesson.explanation.length).toBeGreaterThanOrEqual(2);
      expect(lesson.exercises).toHaveLength(4);
    }
  });

  it("keeps all exercise answer keys internally consistent", () => {
    for (const lesson of b1Lessons) {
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
    const routeIds = b1CourseUnits.flatMap((unit) => unit.lessons.map((lesson) => lesson.id));
    expect(new Set(routeIds)).toEqual(new Set(b1Lessons.map((lesson) => lesson.id)));
    for (const unit of b1CourseUnits) {
      for (const lesson of unit.lessons) {
        expect(lesson.href).toBe("/learn/german/b1/lesson/" + lesson.id);
      }
    }
  });
});
