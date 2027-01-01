import type { Lesson } from "@/lib/lesson-types";

export const a0FirstLesson: Lesson = {
  id: "a0-u1-l2-greetings",
  level: "A0",
  unit: "Unit 1 · First contact",
  title: "Greetings and polite phrases",
  estimatedMinutes: 12,
  objective: "Greet someone, ask how they are, say thank you and say goodbye.",
  introduction:
    "German greetings change with the time of day and the relationship between speakers. Start with a few useful phrases and practise them in a short exchange.",
  dialogue: [
    { speaker: "Anna", german: "Hallo! Guten Morgen!", english: "Hello! Good morning!" },
    { speaker: "Sam", german: "Guten Morgen! Wie geht's?", english: "Good morning! How are you?" },
    { speaker: "Anna", german: "Gut, danke. Und dir?", english: "Fine, thanks. And you?" },
    { speaker: "Sam", german: "Auch gut, danke. Tschüss!", english: "Fine too, thanks. Bye!" },
  ],
  vocabulary: [
    { german: "Hallo", english: "Hello", pronunciation: "HA-loh", note: "Friendly and common." },
    { german: "Guten Morgen", english: "Good morning", pronunciation: "GOO-ten MOR-gen" },
    { german: "Guten Tag", english: "Hello / good day", note: "A polite, neutral greeting." },
    { german: "Danke", english: "Thank you", pronunciation: "DAN-keh" },
    { german: "Bitte", english: "Please / you're welcome", note: "Meaning depends on context." },
    { german: "Tschüss", english: "Bye", note: "Informal goodbye." },
    { german: "Auf Wiedersehen", english: "Goodbye", note: "A more formal or neutral goodbye." },
  ],
  explanation: [
    {
      heading: "Choose a greeting for the situation",
      body: "Use Guten Morgen in the morning and Guten Tag as a polite daytime greeting. Hallo is friendly and widely used.",
    },
    {
      heading: "Informal and formal language",
      body: "Tschüss is informal. Auf Wiedersehen is a safer choice in a formal first encounter. You will learn the full du/Sie system in a later lesson.",
    },
    {
      heading: "Bitte has more than one meaning",
      body: "Bitte can mean please, here you are, or you're welcome. Look at the situation to understand which meaning is intended.",
    },
  ],
  exercises: [
    {
      id: "morning-greeting",
      type: "multiple_choice",
      prompt: "You meet someone at 9 a.m. Which greeting is suitable?",
      options: [
        { id: "a", label: "Guten Morgen!" },
        { id: "b", label: "Gute Nacht!" },
        { id: "c", label: "Auf Wiedersehen!" },
      ],
      correctOptionId: "a",
      explanation: "Guten Morgen means good morning. Gute Nacht is used when saying good night.",
    },
    {
      id: "thank-you",
      type: "text_entry",
      prompt: "Type the German word for “thank you”.",
      acceptedAnswers: ["Danke", "Danke!"],
      placeholder: "Your answer in German",
      explanation: "Danke means thank you. Bitte can mean please or you're welcome.",
    },
    {
      id: "goodbye",
      type: "multiple_choice",
      prompt: "Which phrase is a more formal or neutral goodbye?",
      options: [
        { id: "a", label: "Tschüss!" },
        { id: "b", label: "Auf Wiedersehen!" },
        { id: "c", label: "Hallo!" },
      ],
      correctOptionId: "b",
      explanation: "Auf Wiedersehen is a more formal or neutral goodbye. Tschüss is informal.",
    },
    {
      id: "match-greetings",
      type: "matching",
      prompt: "Match each German phrase to its English meaning.",
      pairs: [
        { id: "hello", left: "Hallo", right: "Hello" },
        { id: "thanks", left: "Danke", right: "Thank you" },
        { id: "bye", left: "Tschüss", right: "Bye" },
      ],
      explanation: "Hallo means hello, Danke means thank you, and Tschüss is an informal goodbye.",
    },
    {
      id: "build-question",
      type: "sentence_order",
      prompt: "Put the words in the correct order to ask “How are you?”",
      tokens: [
        { id: "question-word", text: "Wie" },
        { id: "verb", text: "geht's?" },
      ],
      correctOrder: ["question-word", "verb"],
      explanation: "The phrase is Wie geht's? It is a common informal way to ask how someone is.",
    },
  ],
};
