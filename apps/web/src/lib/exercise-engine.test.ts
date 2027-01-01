import { describe, expect, it } from "vitest";
import { evaluateExercise } from "./exercise-engine";
import type { LessonExercise } from "./lesson-types";

describe("evaluateExercise", () => {
  it("checks multiple-choice answers by option id", () => {
    const exercise: LessonExercise = {
      id: "greeting",
      type: "multiple_choice",
      prompt: "Choose the morning greeting.",
      options: [{ id: "a", label: "Guten Morgen" }, { id: "b", label: "Gute Nacht" }],
      correctOptionId: "a",
      explanation: "Guten Morgen means good morning.",
    };
    expect(evaluateExercise(exercise, "a").correct).toBe(true);
    expect(evaluateExercise(exercise, "b").correct).toBe(false);
  });

  it("accepts case and whitespace variations for text answers", () => {
    const exercise: LessonExercise = {
      id: "thanks",
      type: "text_entry",
      prompt: "Write thank you in German.",
      acceptedAnswers: ["Danke", "Danke!"],
      explanation: "Danke means thank you.",
    };
    expect(evaluateExercise(exercise, "  DANKE  ").correct).toBe(true);
  });

  it("rejects an unrelated text answer", () => {
    const exercise: LessonExercise = {
      id: "thanks",
      type: "text_entry",
      prompt: "Write thank you in German.",
      acceptedAnswers: ["Danke"],
      explanation: "Danke means thank you.",
    };
    expect(evaluateExercise(exercise, "Bitte").correct).toBe(false);
  });
});
