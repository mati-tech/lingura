import Link from "next/link";
import { LearnerAccount } from "@/components/LearnerAccount";
import { b2CourseUnits } from "@/data/b2-course-outline";

export default function B2CourseOverviewPage() {
  const lessonCount = b2CourseUnits.reduce((total, unit) => total + unit.lessons.length, 0);
  const playableCount = b2CourseUnits.reduce((total, unit) => total + unit.lessons.filter((lesson) => lesson.status === "playable").length, 0);

  return (
    <main className="course-page">
      <nav className="lesson-nav"><Link className="lesson-brand" href="/">Lingura<span>.</span></Link><div className="course-nav-actions"><Link href="/">← Back to learning path</Link><LearnerAccount /></div></nav>
      <div className="course-layout">
        <header className="course-heading">
          <p className="eyebrow">GERMAN · B2 · COURSE OVERVIEW</p>
          <h1>Communicate with confidence and precision.</h1>
          <p>Develop convincing arguments, evaluate information, adapt your register and produce structured professional and academic communication.</p>
          <div className="course-stats"><span><strong>{b2CourseUnits.length}</strong> units</span><span><strong>{lessonCount}</strong> lessons</span><span><strong>{playableCount}</strong> interactive now</span></div>
          <Link className="course-review-link" href="/learn/german/b2/review">Review B2 vocabulary ↗</Link>
        </header>
        <div className="course-units">{b2CourseUnits.map((unit) => (
          <section className="course-unit" key={unit.id}>
            <div className="course-unit-heading"><span>{unit.id.replace("unit-", "UNIT ")}</span><h2>{unit.title}</h2></div>
            <div className="course-lesson-list">{unit.lessons.map((lesson) => (
              <article className="course-lesson" key={lesson.id}><span className="course-lesson-number">{lesson.number}</span><div className="course-lesson-copy"><h3>{lesson.title}</h3><p>{lesson.duration} min · Interactive lesson</p></div><Link className="course-lesson-action" href={lesson.href}>Start lesson ↗</Link></article>
            ))}</div>
          </section>
        ))}</div>
      </div>
    </main>
  );
}
