export type B2LessonOutline = { id: string; number: string; title: string; duration: number; status: "playable"; href: string };

export const b2CourseUnits = [
  { id: "unit-1", title: "Argumentation and professional communication", lessons: [
    { id: "b2-u1-l1-arguments", number: "1.1", title: "Developing a convincing argument", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u1-l1-arguments" },
    { id: "b2-u1-l2-register", number: "1.2", title: "Choosing register and nominal style", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u1-l2-register" },
  ]},
  { id: "unit-2", title: "Media, research and reported information", lessons: [
    { id: "b2-u2-l1-reporting", number: "2.1", title: "Reporting claims and viewpoints", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u2-l1-reporting" },
    { id: "b2-u2-l2-sources", number: "2.2", title: "Evaluating sources and evidence", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u2-l2-sources" },
  ]},
  { id: "unit-3", title: "Study, work and complex information", lessons: [
    { id: "b2-u3-l1-collocations", number: "3.1", title: "Precise vocabulary and verb-noun collocations", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u3-l1-collocations" },
    { id: "b2-u3-l2-participles", number: "3.2", title: "Compact descriptions with participle phrases", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u3-l2-participles" },
  ]},
  { id: "unit-4", title: "Debate, nuance and hypothetical reasoning", lessons: [
    { id: "b2-u4-l1-concession", number: "4.1", title: "Concession, emphasis and nuanced contrast", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u4-l1-concession" },
    { id: "b2-u4-l2-past", number: "4.2", title: "Discussing unreal past situations", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u4-l2-past" },
  ]},
  { id: "unit-5", title: "Systems, change and complex processes", lessons: [
    { id: "b2-u5-l1-alternatives", number: "5.1", title: "Passive alternatives and process descriptions", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u5-l1-alternatives" },
    { id: "b2-u5-l2-connectors", number: "5.2", title: "Structuring complex explanations", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u5-l2-connectors" },
  ]},
  { id: "unit-6", title: "Presentations, reports and synthesis", lessons: [
    { id: "b2-u6-l1-reports", number: "6.1", title: "Writing structured reports and proposals", duration: 50, status: "playable", href: "/learn/german/b2/lesson/b2-u6-l1-reports" },
    { id: "b2-u6-l2-integrated", number: "6.2", title: "Integrated B2 communication challenge", duration: 55, status: "playable", href: "/learn/german/b2/lesson/b2-u6-l2-integrated" },
  ]},
] satisfies { id: string; title: string; lessons: B2LessonOutline[] }[];
