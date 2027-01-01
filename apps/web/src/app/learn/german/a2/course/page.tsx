import Link from "next/link";
import { LearnerAccount } from "@/components/LearnerAccount";
import { a2CourseUnits } from "@/data/a2-course-outline";

export default function A2CourseOverviewPage() {
  const lessonCount = a2CourseUnits.reduce((total, unit) => total + unit.lessons.length, 0);
  const playableCount = a2CourseUnits.reduce((total, unit) => total + unit.lessons.filter((lesson) => lesson.status === "playable").length, 0);

  return (
    <main className="course-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <div className="course-nav-actions"><Link href="/">← Back to learning path</Link><LearnerAccount /></div>
      </nav>
      <div className="course-layout">
        <header className="course-heading">
          <p className="eyebrow">GERMAN · A2 · COURSE OVERVIEW</p>
          <h1>Use German in more everyday situations.</h1>
          <p>Talk about past trips, housing, health, work, services and plans using connected language.</p>
          <div className="course-stats">
            <span><strong>{a2CourseUnits.length}</strong> units</span>
            <span><strong>{lessonCount}</strong> lessons</span>
            <span><strong>{playableCount}</strong> interactive now</span>
          </div>
          <Link className="course-review-link" href="/learn/german/a2/review">Review A2 vocabulary ↗</Link>
        </header>
        <div className="course-units">
          {a2CourseUnits.map((unit) => (
            <section className="course-unit" key={unit.id}>
              <div className="course-unit-heading"><span>{unit.id.replace("unit-", "UNIT ")}</span><h2>{unit.title}</h2></div>
              <div className="course-lesson-list">
                {unit.lessons.map((lesson) => (
                  <article className="course-lesson" key={lesson.id}>
                    <span className="course-lesson-number">{lesson.number}</span>
                    <div className="course-lesson-copy"><h3>{lesson.title}</h3><p>{lesson.duration} min · Interactive lesson</p></div>
                    <Link className="course-lesson-action" href={lesson.href}>Start lesson ↗</Link>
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
