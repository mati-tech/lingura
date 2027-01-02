import Link from "next/link";
import { LearnerAccount } from "@/components/LearnerAccount";
import { b1CourseUnits } from "@/data/b1-course-outline";

export default function B1CourseOverviewPage() {
  const lessonCount = b1CourseUnits.reduce((total, unit) => total + unit.lessons.length, 0);
  const playableCount = b1CourseUnits.reduce((total, unit) => total + unit.lessons.filter((lesson) => lesson.status === "playable").length, 0);

  return (
    <main className="course-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <div className="course-nav-actions"><Link href="/">← Back to learning path</Link><LearnerAccount /></div>
      </nav>
      <div className="course-layout">
        <header className="course-heading">
          <p className="eyebrow">GERMAN · B1 · COURSE OVERVIEW</p>
          <h1>Use German independently.</h1>
          <p>Tell connected stories, explain opinions, manage work and everyday situations, and communicate with growing confidence.</p>
          <div className="course-stats">
            <span><strong>{b1CourseUnits.length}</strong> units</span>
            <span><strong>{lessonCount}</strong> lessons</span>
            <span><strong>{playableCount}</strong> interactive now</span>
          </div>
          <Link className="course-review-link" href="/learn/german/b1/review">Review B1 vocabulary ↗</Link>
        </header>
        <div className="course-units">
          {b1CourseUnits.map((unit) => (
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
