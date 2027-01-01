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

  it("checks each matching pair in the displayed order", () => {
    const exercise: LessonExercise = {
      id: "match-phrases",
      type: "matching",
      prompt: "Match each German phrase to its meaning.",
      pairs: [
        { id: "hello", left: "Hallo", right: "Hello" },
        { id: "thanks", left: "Danke", right: "Thank you" },
      ],
      explanation: "Match the complete phrase, not just its first letter.",
    };
    expect(evaluateExercise(exercise, ["hello", "thanks"]).correct).toBe(true);
    expect(evaluateExercise(exercise, ["thanks", "hello"]).correct).toBe(false);
  });

  it("checks sentence token order", () => {
    const exercise: LessonExercise = {
      id: "question-order",
      type: "sentence_order",
      prompt: "Put the words in the correct order.",
      tokens: [{ id: "how", text: "Wie" }, { id: "are", text: "geht's?" }],
      correctOrder: ["how", "are"],
      explanation: "The question is Wie geht's?",
    };
    expect(evaluateExercise(exercise, ["how", "are"]).correct).toBe(true);
    expect(evaluateExercise(exercise, ["are", "how"]).correct).toBe(false);
  });
});
