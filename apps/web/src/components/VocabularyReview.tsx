"use client";

import { useEffect, useMemo, useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import {
  getDueVocabulary,
  mergeReviewSchedules,
  normalizeReviewSchedule,
  scheduleNextReview,
} from "@/lib/vocabulary-review";
import type { ReviewRating, ReviewSchedule, VocabularyCard } from "@/lib/vocabulary-review";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_KEY = "lingura_access_token";

function readSchedule(storageKey: string): ReviewSchedule {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? normalizeReviewSchedule(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function writeSchedule(schedule: ReviewSchedule, storageKey: string) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(schedule));
    return true;
  } catch {
    return false;
  }
}

export function VocabularyReview({ cards, courseId = "de-DE-a0", levelLabel = "A0" }: { cards: VocabularyCard[]; courseId?: string; levelLabel?: string }) {
  const storageKey = courseId === "de-DE-a0" ? "lingura_a0_vocabulary_schedule_v1" : "lingura_" + courseId.replace(/[^a-z0-9]/gi, "_") + "_vocabulary_schedule_v1";
  const scheduleEndpoint = "/api/v1/learners/me/progress/" + courseId + "/vocabulary-schedule";
  const [schedule, setSchedule] = useState<ReviewSchedule>({});
  const [reviewedGerman, setReviewedGerman] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [includeAll, setIncludeAll] = useState(false);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [ready, setReady] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadSchedule() {
      const local = readSchedule(storageKey);
      let resolved = local;
      const token = window.localStorage.getItem(TOKEN_KEY);

      if (token && API_BASE) {
        try {
          const response = await fetch(API_BASE + scheduleEndpoint, {
            headers: { Authorization: "Bearer " + token },
          });
          if (!response.ok) throw new Error("Cloud schedule is unavailable.");
          const remoteData = await response.json() as { schedule?: unknown };
          const remote = normalizeReviewSchedule(remoteData.schedule);
          resolved = mergeReviewSchedules(local, remote);

          if (Object.keys(local).length > 0) {
            const saveResponse = await fetch(API_BASE + scheduleEndpoint, {
              method: "PUT",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
              body: JSON.stringify({ schedule: resolved }),
            });
            if (!saveResponse.ok) throw new Error("Local reviews could not be merged with your account.");
            const savedData = await saveResponse.json() as { schedule?: unknown };
            resolved = mergeReviewSchedules(resolved, normalizeReviewSchedule(savedData.schedule));
          }
          if (!cancelled) setStorageMessage("Your review schedule is connected to your Lingura account.");
        } catch {
          if (!cancelled) setStorageMessage("Cloud sync is unavailable. Your saved reviews on this device are still available.");
        }
      } else if (!cancelled) {
        setStorageMessage("Your review schedule is saved on this device. Sign in and connect the API to sync it.");
      }

      if (cancelled) return;
      setSchedule(resolved);
      setSessionTotal(getDueVocabulary(cards, resolved, Date.now()).length);
      writeSchedule(resolved, storageKey);
      setReady(true);
    }

    void loadSchedule();
    return () => { cancelled = true; };
  }, [cards, scheduleEndpoint, storageKey]);

  const dueCards = useMemo(
    () => getDueVocabulary(cards, schedule, Date.now(), reviewedGerman, includeAll),
    [cards, schedule, reviewedGerman, includeAll],
  );
  const current = dueCards[0];

  async function syncSchedule(updated: ReviewSchedule, token: string) {
    setSyncing(true);
    try {
      const response = await fetch(API_BASE + scheduleEndpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ schedule: updated }),
      });
      if (!response.ok) throw new Error("The account could not save your review schedule.");
      const data = await response.json() as { schedule?: unknown };
      const merged = mergeReviewSchedules(updated, normalizeReviewSchedule(data.schedule));
      setSchedule((currentSchedule) => mergeReviewSchedules(currentSchedule, merged));
      writeSchedule(merged, storageKey);
      setStorageMessage("Your review schedule is saved to your Lingura account.");
    } catch {
      setStorageMessage("Cloud sync failed. Your review schedule remains saved on this device.");
    } finally {
      setSyncing(false);
    }
  }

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
    if (!writeSchedule(updated, storageKey)) {
      setStorageMessage("This browser could not save your schedule. Your current session will continue.");
    }
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (token && API_BASE) {
      void syncSchedule(updated, token);
    } else {
      setStorageMessage("Your review schedule is saved on this device.");
    }
    setReviewedGerman((previous) => [...previous, current.german]);
    setShowAnswer(false);
  }

  if (!ready) {
    return <div className="vocabulary-review-shell"><p>Preparing your vocabulary review…</p></div>;
  }

  return (
    <section className="vocabulary-review-shell" aria-label="German vocabulary review">
      <div className="vocabulary-review-top">
        <div>
          <p className="eyebrow">{levelLabel} · SPACED REVIEW</p>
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
            <div className="vocabulary-flashcard-meta"><span>GERMAN</span><span>{current.pronunciation ?? levelLabel + " vocabulary"}</span></div>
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
                <button type="button" className="rating-again" disabled={syncing} onClick={() => rateCard("again")}><strong>Again</strong><span>10 min</span></button>
                <button type="button" className="rating-hard" disabled={syncing} onClick={() => rateCard("hard")}><strong>Hard</strong><span>1 day+</span></button>
                <button type="button" className="rating-good" disabled={syncing} onClick={() => rateCard("good")}><strong>Good</strong><span>1–3 days+</span></button>
                <button type="button" className="rating-easy" disabled={syncing} onClick={() => rateCard("easy")}><strong>Easy</strong><span>4 days+</span></button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="vocabulary-review-complete" aria-live="polite">
          <div className="vocabulary-review-check">✓</div>
          <h3>{reviewedGerman.length ? "Review session complete" : "You're all caught up!"}</h3>
          <p>{reviewedGerman.length ? "You reviewed " + reviewedGerman.length + " words. Your next reviews will appear when they are due." : "There are no words due right now. You can still practise the full " + levelLabel + " vocabulary set."}</p>
          <button type="button" className="lesson-primary" onClick={startFullReview}>Study all {cards.length} words</button>
        </div>
      )}

      {storageMessage && <p className="vocabulary-storage-message" role="status">{storageMessage}</p>}
      <p className="vocabulary-review-footnote">When signed in with the API configured, your schedule syncs to your learner account. Otherwise it remains on this device.</p>
    </section>
  );
}
