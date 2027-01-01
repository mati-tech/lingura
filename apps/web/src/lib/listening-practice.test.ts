import { describe, expect, it } from "vitest";
import { buildListeningQuestions } from "./listening-practice";
import { a0FirstLesson } from "../data/a0-demo-lesson";
import { a0AdditionalLessons } from "../data/a0-additional-lessons";
import { a0FinalLessons } from "../data/a0-final-lessons";

const allA0Lessons = [a0FirstLesson, ...a0AdditionalLessons, ...a0FinalLessons];

const dialogue = [
  { speaker: "Mia", german: "Guten Morgen!", english: "Good morning!" },
  { speaker: "Noah", german: "Wie heißt du?", english: "What is your name?" },
  { speaker: "Mia", german: "Ich heiße Mia.", english: "My name is Mia." },
  { speaker: "Noah", german: "Danke schön.", english: "Thank you very much." },
];

describe("buildListeningQuestions", () => {
  it("creates one question per dialogue line with the correct answer included", () => {
    const questions = buildListeningQuestions(dialogue);
    expect(questions).toHaveLength(dialogue.length);
    questions.forEach((question, index) => {
      expect(question.line).toEqual(dialogue[index]);
      expect(question.options).toContainEqual({
        id: question.correctOptionId,
        label: dialogue[index].english,
      });
    });
  });

  it("uses at most three unique answer choices", () => {
    const questions = buildListeningQuestions([
      dialogue[0],
      { ...dialogue[1], english: "Good morning!" },
      dialogue[2],
    ]);
    questions.forEach((question) => {
      expect(question.options.length).toBeLessThanOrEqual(3);
      expect(new Set(question.options.map((option) => option.label)).size).toBe(question.options.length);
    });
  });

  it("provides a listening question for every dialogue line in all twelve A0 lessons", () => {
    expect(allA0Lessons).toHaveLength(12);
    for (const lesson of allA0Lessons) {
      const questions = buildListeningQuestions(lesson.dialogue);
      expect(questions).toHaveLength(lesson.dialogue.length);
      questions.forEach((question) => {
        expect(question.options.some((option) => option.id === question.correctOptionId)).toBe(true);
      });
    }
  });

  it("handles a dialogue with only one line", () => {
    const [question] = buildListeningQuestions([dialogue[0]]);
    expect(question.options).toEqual([{ id: "0", label: "Good morning!" }]);
    expect(question.correctOptionId).toBe("0");
  });
});
