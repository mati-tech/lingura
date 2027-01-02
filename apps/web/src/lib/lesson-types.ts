export type MultipleChoiceExercise = {
  id: string;
  type: "multiple_choice";
  prompt: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
};

export type TextEntryExercise = {
  id: string;
  type: "text_entry";
  prompt: string;
  acceptedAnswers: string[];
  placeholder?: string;
  explanation: string;
};

export type MatchingExercise = {
  id: string;
  type: "matching";
  prompt: string;
  pairs: { id: string; left: string; right: string }[];
  explanation: string;
};

export type SentenceOrderExercise = {
  id: string;
  type: "sentence_order";
  prompt: string;
  tokens: { id: string; text: string }[];
  correctOrder: string[];
  explanation: string;
};

export type LessonExercise =
  | MultipleChoiceExercise
  | TextEntryExercise
  | MatchingExercise
  | SentenceOrderExercise;

export type LessonWord = {
  german: string;
  english: string;
  pronunciation?: string;
  note?: string;
};

export type Lesson = {
  id: string;
  level: "A0" | "A1" | "A2" | "B1" | "B2";
  unit: string;
  title: string;
  estimatedMinutes: number;
  objective: string;
  introduction: string;
  dialogue: { speaker: string; german: string; english: string }[];
  vocabulary: LessonWord[];
  explanation: { heading: string; body: string }[];
  exercises: LessonExercise[];
};
