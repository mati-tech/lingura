import { describe, expect, it } from "vitest";
import { getDueVocabulary, scheduleNextReview } from "./vocabulary-review";
import type { ReviewSchedule, VocabularyCard } from "./vocabulary-review";

const cards: VocabularyCard[] = [
  { german: "Hallo", english: "Hello" },
  { german: "Danke", english: "Thank you" },
  { german: "Tschüss", english: "Bye" },
];
const now = 1_800_000_000_000;

describe("vocabulary review scheduling", () => {
  it("starts unseen words as due and excludes words already reviewed this session", () => {
    expect(getDueVocabulary(cards, {}, now)).toHaveLength(3);
    expect(getDueVocabulary(cards, {}, now, ["Hallo"]).map((card) => card.german)).toEqual(["Danke", "Tschüss"]);
  });

  it("keeps future cards out of the due queue unless all cards are requested", () => {
    const schedule: ReviewSchedule = {
      Hallo: { dueAt: now + 60_000, intervalDays: 1, repetitions: 1, ease: 2.5 },
    };
    expect(getDueVocabulary(cards, schedule, now).map((card) => card.german)).toEqual(["Danke", "Tschüss"]);
    expect(getDueVocabulary(cards, schedule, now, [], true)).toHaveLength(3);
  });

  it("schedules Again soon and resets the repetition streak", () => {
    const result = scheduleNextReview(
      { dueAt: now, intervalDays: 3, repetitions: 2, ease: 2.5 },
      "again",
      now,
    );
    expect(result.repetitions).toBe(0);
    expect(result.dueAt).toBe(now + 10 * 60 * 1000);
  });

  it("gives Good and Easy progressively longer intervals", () => {
    const firstGood = scheduleNextReview(undefined, "good", now);
    const secondGood = scheduleNextReview(firstGood, "good", now);
    const firstEasy = scheduleNextReview(undefined, "easy", now);
    expect(firstGood.intervalDays).toBe(1);
    expect(secondGood.intervalDays).toBe(3);
    expect(firstEasy.intervalDays).toBe(4);
  });

  it("never lowers ease below its minimum", () => {
    let record = { dueAt: now, intervalDays: 1, repetitions: 1, ease: 1.3 };
    for (let index = 0; index < 10; index += 1) {
      record = scheduleNextReview(record, "again", now);
    }
    expect(record.ease).toBeGreaterThanOrEqual(1.3);
  });
});
