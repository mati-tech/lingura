export type B1LessonOutline = { id: string; number: string; title: string; duration: number; status: "playable"; href: string };

export const b1CourseUnits = [
  { id: "unit-1", title: "Work, study and applications", lessons: [
    { id: "b1-u1-l1-experience", number: "1.1", title: "Describing experience and achievements", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u1-l1-experience" },
    { id: "b1-u1-l2-applications", number: "1.2", title: "Applications and formal communication", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u1-l2-applications" },
  ]},
  { id: "unit-2", title: "Stories, memories and change", lessons: [
    { id: "b1-u2-l1-narrating", number: "2.1", title: "Telling a story in the past", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u2-l1-narrating" },
    { id: "b1-u2-l2-time", number: "2.2", title: "Sequencing events and experiences", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u2-l2-time" },
  ]},
  { id: "unit-3", title: "Opinions, media and society", lessons: [
    { id: "b1-u3-l1-arguments", number: "3.1", title: "Giving reasons and contrasting ideas", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u3-l1-arguments" },
    { id: "b1-u3-l2-media", number: "3.2", title: "Media, information and indirect questions", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u3-l2-media" },
  ]},
  { id: "unit-4", title: "Plans, wishes and relationships", lessons: [
    { id: "b1-u4-l1-wishes", number: "4.1", title: "Polite requests and hypothetical situations", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u4-l1-wishes" },
    { id: "b1-u4-l2-people", number: "4.2", title: "Describing people and things with relative clauses", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u4-l2-people" },
  ]},
  { id: "unit-5", title: "Environment, services and everyday systems", lessons: [
    { id: "b1-u5-l1-processes", number: "5.1", title: "Explaining processes with the passive", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u5-l1-processes" },
    { id: "b1-u5-l2-purpose", number: "5.2", title: "Explaining purpose and intention", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u5-l2-purpose" },
  ]},
  { id: "unit-6", title: "Health, communication and independent use", lessons: [
    { id: "b1-u6-l1-complaints", number: "6.1", title: "Explaining problems and making a complaint", duration: 45, status: "playable", href: "/learn/german/b1/lesson/b1-u6-l1-complaints" },
    { id: "b1-u6-l2-integrated", number: "6.2", title: "Integrated B1 communication challenge", duration: 50, status: "playable", href: "/learn/german/b1/lesson/b1-u6-l2-integrated" },
  ]},
] satisfies { id: string; title: string; lessons: B1LessonOutline[] }[];
