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

export type LessonExercise = MultipleChoiceExercise | TextEntryExercise;

export type LessonWord = {
  german: string;
  english: string;
  pronunciation?: string;
  note?: string;
};

export type Lesson = {
  id: string;
  level: "A0";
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
