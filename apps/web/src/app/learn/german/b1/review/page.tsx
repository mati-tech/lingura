import Link from "next/link";
import { VocabularyReview } from "@/components/VocabularyReview";
import { b1Lessons } from "@/data/b1-lessons";

export default function B1VocabularyReviewPage() {
  const seen = new Set<string>();
  const cards = b1Lessons.flatMap((lesson) => lesson.vocabulary).filter((word) => {
    if (seen.has(word.german)) return false;
    seen.add(word.german);
    return true;
  });

  return (
    <main className="lesson-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <Link href="/learn/german/b1/course">← Back to B1 course</Link>
      </nav>
      <div className="lesson-layout">
        <header className="lesson-heading">
          <p className="eyebrow">GERMAN · B1 · VOCABULARY REVIEW</p>
          <h1>Keep useful language ready.</h1>
          <p className="lesson-objective">Review {cards.length} unique words and phrases from the B1 lessons. Rate each card to schedule your next review.</p>
        </header>
        <VocabularyReview cards={cards} courseId="de-DE-b1" levelLabel="B1" />
      </div>
    </main>
  );
}
