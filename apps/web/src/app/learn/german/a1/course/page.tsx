import Link from "next/link";
import { LearnerAccount } from "@/components/LearnerAccount";
import { a1CourseUnits } from "@/data/a1-course-outline";

export default function A1CourseOverviewPage() {
  const lessonCount = a1CourseUnits.reduce((total, unit) => total + unit.lessons.length, 0);
  const playableCount = a1CourseUnits.reduce((total, unit) => total + unit.lessons.filter((lesson) => lesson.status === "playable").length, 0);

  return (
    <main className="course-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <div className="course-nav-actions"><Link href="/">← Back to learning path</Link><LearnerAccount /></div>
      </nav>
      <div className="course-layout">
        <header className="course-heading">
          <p className="eyebrow">GERMAN · A1 · COURSE OVERVIEW</p>
          <h1>Build your everyday German.</h1>
          <p>Move beyond first phrases. Talk about routines, people, shopping, work, transport and plans with simple connected language.</p>
          <div className="course-stats">
            <span><strong>{a1CourseUnits.length}</strong> units</span>
            <span><strong>{lessonCount}</strong> lessons</span>
            <span><strong>{playableCount}</strong> interactive now</span>
          </div>
          <div className="course-nav-actions"><Link className="course-review-link" href="/learn/german/a1/review">Review A1 vocabulary ↗</Link><Link className="course-review-link" href="/learn/german/a2/course">Continue to A2 ↗</Link></div>
        </header>
        <div className="course-units">
          {a1CourseUnits.map((unit) => (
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
