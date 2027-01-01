import Link from "next/link";
import { VocabularyReview } from "@/components/VocabularyReview";
import { a2Lessons } from "@/data/a2-lessons";

export default function A2VocabularyReviewPage() {
  const seen = new Set<string>();
  const cards = a2Lessons.flatMap((lesson) => lesson.vocabulary).filter((word) => {
    if (seen.has(word.german)) return false;
    seen.add(word.german);
    return true;
  });

  return (
    <main className="lesson-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <Link href="/learn/german/a2/course">← Back to A2 course</Link>
      </nav>
      <div className="lesson-layout">
        <header className="lesson-heading">
          <p className="eyebrow">GERMAN · A2 · VOCABULARY REVIEW</p>
          <h1>Keep useful language ready.</h1>
          <p className="lesson-objective">Review {cards.length} unique words and phrases from the A2 lessons. Rate each card to schedule your next review.</p>
        </header>
        <VocabularyReview cards={cards} courseId="de-DE-a2" levelLabel="A2" />
      </div>
    </main>
  );
}
