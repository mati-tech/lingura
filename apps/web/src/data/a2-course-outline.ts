export type A2LessonOutline = {
  id: string;
  number: string;
  title: string;
  duration: number;
  status: "playable";
  href: string;
};

export const a2CourseUnits = [
  { id: "unit-1", title: "Housing and neighbourhood", lessons: [
    { id: "a2-u1-l1-location", number: "1.1", title: "Rooms, furniture and dative location", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u1-l1-location" },
    { id: "a2-u1-l2-moving", number: "1.2", title: "Moving and two-way prepositions", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u1-l2-moving" },
  ]},
  { id: "unit-2", title: "Travel and accommodation", lessons: [
    { id: "a2-u2-l1-trips", number: "2.1", title: "Talking about past trips with Perfekt", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u2-l1-trips" },
    { id: "a2-u2-l2-hotel", number: "2.2", title: "Hotels, tickets and travel problems", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u2-l2-hotel" },
  ]},
  { id: "unit-3", title: "Health and everyday problems", lessons: [
    { id: "a2-u3-l1-symptoms", number: "3.1", title: "Symptoms and reflexive verbs", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u3-l1-symptoms" },
    { id: "a2-u3-l2-appointments", number: "3.2", title: "Appointments, advice and past experiences", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u3-l2-appointments" },
  ]},
  { id: "unit-4", title: "Work and education", lessons: [
    { id: "a2-u4-l1-reasons", number: "4.1", title: "Work tasks and subordinate clauses", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u4-l1-reasons" },
    { id: "a2-u4-l2-goals", number: "4.2", title: "Courses, goals and infinitive with zu", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u4-l2-goals" },
  ]},
  { id: "unit-5", title: "Services and administration", lessons: [
    { id: "a2-u5-l1-comparisons", number: "5.1", title: "Comparisons and shopping choices", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u5-l1-comparisons" },
    { id: "a2-u5-l2-services", number: "5.2", title: "Forms, quantities and service requests", duration: 45, status: "playable", href: "/learn/german/a2/lesson/a2-u5-l2-services" },
  ]},
  { id: "unit-6", title: "Experiences, media and plans", lessons: [
    { id: "a2-u6-l1-experiences", number: "6.1", title: "Experiences and connected messages", duration: 40, status: "playable", href: "/learn/german/a2/lesson/a2-u6-l1-experiences" },
    { id: "a2-u6-l2-integrated", number: "6.2", title: "Integrated A2 communication", duration: 45, status: "playable", href: "/learn/german/a2/lesson/a2-u6-l2-integrated" },
  ]},
] satisfies { id: string; title: string; lessons: A2LessonOutline[] }[];
