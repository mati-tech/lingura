import type { LessonExercise } from "./lesson-types";

export type ExerciseAnswer = string | string[];
export type ExerciseResult = {
  correct: boolean;
  explanation: string;
};

function normalizeAnswer(value: string): string {
  return value.trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
}

export function evaluateExercise(
  exercise: LessonExercise,
  answer: ExerciseAnswer,
): ExerciseResult {
  let correct = false;

  switch (exercise.type) {
    case "multiple_choice":
      correct = typeof answer === "string" && answer === exercise.correctOptionId;
      break;
    case "text_entry":
      correct =
        typeof answer === "string" &&
        exercise.acceptedAnswers.some(
          (candidate) => normalizeAnswer(candidate) === normalizeAnswer(answer),
        );
      break;
    case "matching":
      correct =
        Array.isArray(answer) &&
        answer.length === exercise.pairs.length &&
        exercise.pairs.every((pair, index) => answer[index] === pair.id);
      break;
    case "sentence_order":
      correct =
        Array.isArray(answer) &&
        answer.length === exercise.correctOrder.length &&
        answer.every((tokenId, index) => tokenId === exercise.correctOrder[index]);
      break;
  }

  return { correct, explanation: exercise.explanation };
}
