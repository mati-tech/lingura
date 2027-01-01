export type A1LessonOutline = {
  id: string;
  number: string;
  title: string;
  duration: number;
  status: "playable";
  href: string;
};

export const a1CourseUnits = [
  { id: "unit-1", title: "Everyday life", lessons: [
    { id: "a1-u1-l1-routines", number: "1.1", title: "Daily routines and the present tense", duration: 30, status: "playable", href: "/learn/german/a1/lesson/a1-u1-l1-routines" },
    { id: "a1-u1-l2-time", number: "1.2", title: "Time, frequency and appointments", duration: 30, status: "playable", href: "/learn/german/a1/lesson/a1-u1-l2-time" },
  ]},
  { id: "unit-2", title: "People and home", lessons: [
    { id: "a1-u2-l1-family", number: "2.1", title: "Family, friends and possessives", duration: 30, status: "playable", href: "/learn/german/a1/lesson/a1-u2-l1-family" },
    { id: "a1-u2-l2-home", number: "2.2", title: "Home, rooms and location", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u2-l2-home" },
  ]},
  { id: "unit-3", title: "Food and shopping", lessons: [
    { id: "a1-u3-l1-food", number: "3.1", title: "Food, quantities and the accusative", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u3-l1-food" },
    { id: "a1-u3-l2-shopping", number: "3.2", title: "Shopping and polite requests", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u3-l2-shopping" },
  ]},
  { id: "unit-4", title: "Work, study and free time", lessons: [
    { id: "a1-u4-l1-work", number: "4.1", title: "Work and study with modal verbs", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u4-l1-work" },
    { id: "a1-u4-l2-hobbies", number: "4.2", title: "Hobbies and separable verbs", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u4-l2-hobbies" },
  ]},
  { id: "unit-5", title: "Around town", lessons: [
    { id: "a1-u5-l1-directions", number: "5.1", title: "Places and directions", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u5-l1-directions" },
    { id: "a1-u5-l2-transport", number: "5.2", title: "Getting around by public transport", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u5-l2-transport" },
  ]},
  { id: "unit-6", title: "Invitations and messages", lessons: [
    { id: "a1-u6-l1-invitations", number: "6.1", title: "Invitations and reasons", duration: 35, status: "playable", href: "/learn/german/a1/lesson/a1-u6-l1-invitations" },
    { id: "a1-u6-l2-integrated", number: "6.2", title: "Integrated A1 communication", duration: 40, status: "playable", href: "/learn/german/a1/lesson/a1-u6-l2-integrated" },
  ]},
] satisfies { id: string; title: string; lessons: A1LessonOutline[] }[];
