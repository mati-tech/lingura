import type { LessonExercise } from "./lesson-types";

export type ExerciseResult = {
  correct: boolean;
  explanation: string;
};

function normalizeAnswer(value: string): string {
  return value.trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
}

export function evaluateExercise(
  exercise: LessonExercise,
  answer: string,
): ExerciseResult {
  if (exercise.type === "multiple_choice") {
    const correct = answer === exercise.correctOptionId;
    return { correct, explanation: exercise.explanation };
  }

  const normalized = normalizeAnswer(answer);
  const correct = exercise.acceptedAnswers.some(
    (candidate) => normalizeAnswer(candidate) === normalized,
  );
  return { correct, explanation: exercise.explanation };
}
