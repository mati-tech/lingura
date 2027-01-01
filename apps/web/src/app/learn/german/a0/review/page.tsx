import Link from "next/link";
import { VocabularyReview } from "@/components/VocabularyReview";
import { a0FirstLesson } from "@/data/a0-demo-lesson";
import { a0AdditionalLessons } from "@/data/a0-additional-lessons";
import { a0FinalLessons } from "@/data/a0-final-lessons";

export default function A0VocabularyReviewPage() {
  const lessons = [a0FirstLesson, ...a0AdditionalLessons, ...a0FinalLessons];
  const seen = new Set<string>();
  const cards = lessons.flatMap((lesson) => lesson.vocabulary).filter((word) => {
    if (seen.has(word.german)) return false;
    seen.add(word.german);
    return true;
  });

  return (
    <main className="lesson-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <Link href="/learn/german/a0/course">← Back to A0 course</Link>
      </nav>
      <div className="lesson-layout">
        <header className="lesson-heading">
          <p className="eyebrow">GERMAN · A0 / PRE-A1 · VOCABULARY REVIEW</p>
          <h1>Make new words stick.</h1>
          <p className="lesson-objective">A short daily review of {cards.length} unique words and phrases from your A0 lessons. Rate each card honestly so the next review is scheduled at the right time.</p>
        </header>
        <VocabularyReview cards={cards} />
      </div>
    </main>
  );
}
