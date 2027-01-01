import { describe, expect, it } from "vitest";
import { a0AdditionalLessons } from "./a0-additional-lessons";
import { a0FinalLessons } from "./a0-final-lessons";

const allAdditionalLessons = [...a0AdditionalLessons, ...a0FinalLessons];

describe("additional A0 lesson content", () => {
  it("contains eleven unique, complete lessons", () => {
    expect(a0AdditionalLessons).toHaveLength(5);
    expect(a0FinalLessons).toHaveLength(6);
    expect(allAdditionalLessons).toHaveLength(11);
    expect(new Set(allAdditionalLessons.map((lesson) => lesson.id)).size).toBe(11);
    for (const lesson of allAdditionalLessons) {
      expect(lesson.objective.length).toBeGreaterThan(20);
      expect(lesson.dialogue.length).toBeGreaterThanOrEqual(2);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(4);
      expect(lesson.explanation.length).toBeGreaterThanOrEqual(2);
      expect(lesson.exercises.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("uses only exercise types supported by the lesson player", () => {
    for (const lesson of allAdditionalLessons) {
      for (const exercise of lesson.exercises) {
        expect(["multiple_choice", "text_entry", "matching", "sentence_order"]).toContain(exercise.type);
      }
    }
  });

  it("keeps every exercise answer key internally consistent", () => {
    for (const lesson of a0AdditionalLessons) {
      for (const exercise of lesson.exercises) {
        if (exercise.type === "multiple_choice") {
          expect(exercise.options.some((option) => option.id === exercise.correctOptionId)).toBe(true);
        }
        if (exercise.type === "matching") {
          expect(new Set(exercise.pairs.map((pair) => pair.id)).size).toBe(exercise.pairs.length);
        }
      }
    }
  });
});
