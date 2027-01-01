"use client";

import { useEffect, useMemo, useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import { getDueVocabulary, scheduleNextReview } from "@/lib/vocabulary-review";
import type { ReviewRating, ReviewSchedule, VocabularyCard } from "@/lib/vocabulary-review";

const STORAGE_KEY = "lingura_a0_vocabulary_schedule_v1";

function readSchedule(): ReviewSchedule {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed as ReviewSchedule;
  } catch {
    return {};
  }
}

export function VocabularyReview({ cards }: { cards: VocabularyCard[] }) {
  const [schedule, setSchedule] = useState<ReviewSchedule>({});
  const [reviewedGerman, setReviewedGerman] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [includeAll, setIncludeAll] = useState(false);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [ready, setReady] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");

  useEffect(() => {
    const saved = readSchedule();
    setSchedule(saved);
    setSessionTotal(getDueVocabulary(cards, saved, Date.now()).length);
    setReady(true);
  }, [cards]);

  const dueCards = useMemo(
    () => getDueVocabulary(cards, schedule, Date.now(), reviewedGerman, includeAll),
    [cards, schedule, reviewedGerman, includeAll],
  );
  const current = dueCards[0];

  function startFullReview() {
    setReviewedGerman([]);
    setShowAnswer(false);
    setIncludeAll(true);
    setSessionTotal(cards.length);
  }

  function rateCard(rating: ReviewRating) {
    if (!current) return;
    const updated = {
      ...schedule,
      [current.german]: scheduleNextReview(schedule[current.german], rating, Date.now()),
    };
    setSchedule(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setStorageMessage("Your review schedule is saved on this device.");
    } catch {
      setStorageMessage("This browser could not save your schedule. Your current session will continue.");
    }
    setReviewedGerman((previous) => [...previous, current.german]);
    setShowAnswer(false);
  }

  function restartDueReview() {
    setReviewedGerman([]);
    setShowAnswer(false);
    setIncludeAll(false);
    setSessionTotal(getDueVocabulary(cards, schedule, Date.now()).length);
  }

  if (!ready) {
    return <div className="vocabulary-review-shell"><p>Preparing your vocabulary review…</p></div>;
  }

  return (
    <section className="vocabulary-review-shell" aria-label="German vocabulary review">
      <div className="vocabulary-review-top">
        <div>
          <p className="eyebrow">A0 · SPACED REVIEW</p>
          <h2>Remember every word.</h2>
          <p>Review a small set of German words and tell Lingura how easily you remembered each one.</p>
        </div>
        <div className="vocabulary-review-count">
          <strong>{dueCards.length}</strong>
          <span>{includeAll ? "left in this session" : "due now"}</span>
        </div>
      </div>

      {current ? (
        <>
          <div className="vocabulary-review-progress">
            <span>SESSION PROGRESS</span>
            <span>{reviewedGerman.length} / {sessionTotal}</span>
          </div>
          <div className="vocabulary-review-track"><span style={{ width: (sessionTotal ? Math.min(100, reviewedGerman.length / sessionTotal * 100) : 0) + "%" }} /></div>
          <article className="vocabulary-flashcard">
            <div className="vocabulary-flashcard-meta"><span>GERMAN</span><span>{current.pronunciation ?? "A0 vocabulary"}</span></div>
            <div className="vocabulary-flashcard-word">
              <strong>{current.german}</strong>
              <SpeakButton text={current.german} />
            </div>
            {showAnswer ? (
              <div className="vocabulary-flashcard-answer" aria-live="polite">
                <span>ENGLISH MEANING</span>
                <strong>{current.english}</strong>
                {current.note && <p>{current.note}</p>}
              </div>
            ) : (
              <button className="vocabulary-reveal" type="button" onClick={() => setShowAnswer(true)}>Show meaning</button>
            )}
          </article>
          {showAnswer && (
            <div className="vocabulary-rating" aria-label="How well did you remember this word?">
              <p>How well did you remember it?</p>
              <div>
                <button type="button" className="rating-again" onClick={() => rateCard("again")}><strong>Again</strong><span>10 min</span></button>
                <button type="button" className="rating-hard" onClick={() => rateCard("hard")}><strong>Hard</strong><span>1 day+</span></button>
                <button type="button" className="rating-good" onClick={() => rateCard("good")}><strong>Good</strong><span>1–3 days+</span></button>
                <button type="button" className="rating-easy" onClick={() => rateCard("easy")}><strong>Easy</strong><span>4 days+</span></button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="vocabulary-review-complete" aria-live="polite">
          <div className="vocabulary-review-check">✓</div>
          <h3>{reviewedGerman.length ? "Review session complete" : "You're all caught up!"}</h3>
          <p>{reviewedGerman.length ? "You reviewed " + reviewedGerman.length + " words. Your next reviews will appear when they are due." : "There are no words due right now. You can still practise the full A0 vocabulary set."}</p>
          {includeAll || reviewedGerman.length ? (
            <button type="button" className="lesson-primary" onClick={restartDueReview}>Review due words again</button>
          ) : (
            <button type="button" className="lesson-primary" onClick={startFullReview}>Study all {cards.length} words</button>
          )}
        </div>
      )}

      {storageMessage && <p className="vocabulary-storage-message" role="status">{storageMessage}</p>}
      <p className="vocabulary-review-footnote">Your schedule is stored in this browser on this device. It is not yet synchronised with your Lingura account.</p>
    </section>
  );
}
