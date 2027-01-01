import Link from "next/link";
import { LessonPlayer } from "@/components/LessonPlayer";
import { ListeningPractice } from "@/components/ListeningPractice";
import { SpeakButton } from "@/components/SpeakButton";
import { a0FirstLesson } from "@/data/a0-demo-lesson";

export default function A0LessonPage() {
  const lesson = a0FirstLesson;

  return (
    <main className="lesson-page">
      <nav className="lesson-nav">
        <Link className="lesson-brand" href="/">Lingura<span>.</span></Link>
        <Link href="/learn/german/a0/course">← Back to A0 course</Link>
      </nav>
      <div className="lesson-layout">
        <header className="lesson-heading">
          <p className="eyebrow">GERMAN · A0 / PRE-A1 · {lesson.unit.toUpperCase()}</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-objective">{lesson.objective}</p>
          <span className="lesson-time">◷ {lesson.estimatedMinutes} min lesson</span>
        </header>
        <section className="lesson-section">
          <p className="eyebrow">01 · START HERE</p>
          <p>{lesson.introduction}</p>
        </section>
        <section className="lesson-section">
          <p className="eyebrow">02 · LISTENING PRACTICE</p>
          <ListeningPractice dialogue={lesson.dialogue} lessonId={lesson.id} />
        </section>
        <section className="lesson-section">
          <p className="eyebrow">03 · READ THE CONVERSATION</p>
          <div className="lesson-dialogue">
            {lesson.dialogue.map((line, index) => (
              <article key={`${line.speaker}-${index}`}>
                <span>{line.speaker}</span>
                <div><div className="lesson-speech-line"><strong>{line.german}</strong><SpeakButton text={line.german} /></div><p>{line.english}</p></div>
              </article>
            ))}
          </div>
        </section>
        <section className="lesson-section">
          <p className="eyebrow">04 · KEY VOCABULARY</p>
          <div className="lesson-vocabulary">
            {lesson.vocabulary.map((word) => (
              <article key={word.german}>
                <div className="lesson-speech-line"><div><strong>{word.german}</strong>{word.pronunciation && <small>{word.pronunciation}</small>}</div><SpeakButton text={word.german} /></div>
                <p>{word.english}</p>
                {word.note && <small>{word.note}</small>}
              </article>
            ))}
          </div>
        </section>
        <section className="lesson-section">
          <p className="eyebrow">05 · UNDERSTAND THE PATTERNS</p>
          <div className="lesson-explanations">
            {lesson.explanation.map((item) => (
              <article key={item.heading}><h2>{item.heading}</h2><p>{item.body}</p></article>
            ))}
          </div>
        </section>
        <section className="lesson-section">
          <p className="eyebrow">06 · YOUR TURN</p>
          <LessonPlayer lesson={lesson} />
        </section>
      </div>
    </main>
  );
}
