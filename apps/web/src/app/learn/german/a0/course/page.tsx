import Link from "next/link";
import { a0CourseUnits } from "@/data/a0-course-outline";
import { LearnerAccount } from "@/components/LearnerAccount";

export default function A0CourseOverviewPage() {
  const lessonCount = a0CourseUnits.reduce((total, unit) => total + unit.lessons.length, 0);
  const playableCount = a0CourseUnits.reduce((total, unit) => total + unit.lessons.filter((lesson) => lesson.status === "playable").length, 0);

  return (
    <main className="course-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <div className="course-nav-actions"><Link href="/">← Back to learning path</Link><LearnerAccount /></div>
      </nav>
      <div className="course-layout">
        <header className="course-heading">
          <p className="eyebrow">GERMAN · A0 / PRE-A1 · COURSE OVERVIEW</p>
          <h1>Your first steps in German.</h1>
          <p>Start with sounds and greetings, then build the language you need for simple everyday conversations.</p>
          <div className="course-stats">
            <span><strong>{a0CourseUnits.length}</strong> units</span>
            <span><strong>{lessonCount}</strong> lessons drafted</span>
            <span><strong>{playableCount}</strong> interactive now</span>
          </div>
          <div className="course-nav-actions"><Link className="course-review-link" href="/learn/german/a0/review">Review A0 vocabulary ↗</Link><Link className="course-review-link" href="/learn/german/a1/course">Continue to A1 ↗</Link></div>
        </header>
        <div className="course-units">
          {a0CourseUnits.map((unit) => (
            <section className="course-unit" key={unit.id}>
              <div className="course-unit-heading"><span>{unit.id.replace("unit-", "UNIT ")}</span><h2>{unit.title}</h2></div>
              <div className="course-lesson-list">
                {unit.lessons.map((lesson) => (
                  <article className="course-lesson" key={lesson.id}>
                    <span className="course-lesson-number">{lesson.number}</span>
                    <div className="course-lesson-copy"><h3>{lesson.title}</h3><p>{lesson.duration} min · {lesson.status === "playable" ? "Interactive lesson" : "Lesson content drafted"}</p></div>
                    {lesson.status === "playable" && lesson.href ? <Link className="course-lesson-action" href={lesson.href}>Start lesson ↗</Link> : <span className="course-lesson-status">Coming to player</span>}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
