import Link from "next/link";
import { VocabularyReview } from "@/components/VocabularyReview";
import { a1Lessons } from "@/data/a1-lessons";

export default function A1VocabularyReviewPage() {
  const seen = new Set<string>();
  const cards = a1Lessons.flatMap((lesson) => lesson.vocabulary).filter((word) => {
    if (seen.has(word.german)) return false;
    seen.add(word.german);
    return true;
  });

  return (
    <main className="lesson-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <Link href="/learn/german/a1/course">← Back to A1 course</Link>
      </nav>
      <div className="lesson-layout">
        <header className="lesson-heading">
          <p className="eyebrow">GERMAN · A1 · VOCABULARY REVIEW</p>
          <h1>Make everyday words stick.</h1>
          <p className="lesson-objective">Review {cards.length} unique words and phrases from the A1 lessons. Rate each card to schedule your next review.</p>
        </header>
        <VocabularyReview cards={cards} courseId="de-DE-a1" levelLabel="A1" />
      </div>
    </main>
  );
}
