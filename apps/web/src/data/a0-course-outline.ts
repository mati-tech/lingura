export type A0LessonOutline = {
  id: string;
  number: string;
  title: string;
  duration: number;
  status: "playable" | "draft";
  href?: string;
};

export const a0CourseUnits = [
  {
    id: "unit-1",
    title: "First contact",
    lessons: [
      { id: "sounds", number: "1.1", title: "German sounds and the alphabet", duration: 15, status: "playable", href: "/learn/german/a0/lesson/a0-u1-l1-sounds" },
      { id: "greetings", number: "1.2", title: "Greetings and polite phrases", duration: 12, status: "playable", href: "/learn/german/a0" },
    ],
  },
  {
    id: "unit-2",
    title: "Who are you?",
    lessons: [
      { id: "introductions", number: "2.1", title: "Names and introductions", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u2-l1-introductions" },
      { id: "countries", number: "2.2", title: "Countries and languages", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u2-l2-countries" },
    ],
  },
  {
    id: "unit-3",
    title: "Numbers and details",
    lessons: [
      { id: "numbers", number: "3.1", title: "Numbers and contact details", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u3-l1-numbers" },
      { id: "dates", number: "3.2", title: "Days, dates and simple appointments", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u3-l2-dates" },
    ],
  },
  {
    id: "unit-4",
    title: "Things around you",
    lessons: [
      { id: "objects", number: "4.1", title: "Objects and articles", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u4-l1-objects" },
      { id: "identifying", number: "4.2", title: "What is it?", duration: 20, status: "playable", href: "/learn/german/a0/lesson/a0-u4-l2-identifying" },
    ],
  },
  {
    id: "unit-5",
    title: "People and everyday needs",
    lessons: [
      { id: "family", number: "5.1", title: "Family and haben", duration: 22, status: "playable", href: "/learn/german/a0/lesson/a0-u5-l1-family" },
      { id: "food", number: "5.2", title: "Food and polite requests", duration: 22, status: "playable", href: "/learn/german/a0/lesson/a0-u5-l2-food" },
    ],
  },
  {
    id: "unit-6",
    title: "Simple exchanges",
    lessons: [
      { id: "questions", number: "6.1", title: "Questions, nicht and kein", duration: 22, status: "playable", href: "/learn/german/a0/lesson/a0-u6-l1-questions" },
      { id: "conversation", number: "6.2", title: "Your first German conversation", duration: 25, status: "playable", href: "/learn/german/a0/lesson/a0-u6-l2-conversation" },
    ],
  },
] satisfies {
  id: string;
  title: string;
  lessons: A0LessonOutline[];
}[];
