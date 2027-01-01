import { describe, expect, it } from "vitest";
import {
  getDueVocabulary,
  mergeReviewSchedules,
  normalizeReviewSchedule,
  scheduleNextReview,
} from "./vocabulary-review";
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
      Hallo: { dueAt: now + 60_000, intervalDays: 1, repetitions: 1, ease: 2.5, updatedAt: now },
    };
    expect(getDueVocabulary(cards, schedule, now).map((card) => card.german)).toEqual(["Danke", "Tschüss"]);
    expect(getDueVocabulary(cards, schedule, now, [], true)).toHaveLength(3);
  });

  it("schedules Again soon and resets the repetition streak", () => {
    const result = scheduleNextReview(
      { dueAt: now, intervalDays: 3, repetitions: 2, ease: 2.5, updatedAt: now - 1 },
      "again",
      now,
    );
    expect(result.repetitions).toBe(0);
    expect(result.dueAt).toBe(now + 10 * 60 * 1000);
    expect(result.updatedAt).toBe(now);
  });

  it("gives Good and Easy progressively longer intervals", () => {
    const firstGood = scheduleNextReview(undefined, "good", now);
    const secondGood = scheduleNextReview(firstGood, "good", now);
    const firstEasy = scheduleNextReview(undefined, "easy", now);
    expect(firstGood.intervalDays).toBe(1);
    expect(secondGood.intervalDays).toBe(3);
    expect(firstEasy.intervalDays).toBe(4);
  });

  it("keeps ease within the supported range", () => {
    let record = { dueAt: now, intervalDays: 1, repetitions: 1, ease: 4.95, updatedAt: now };
    for (let index = 0; index < 10; index += 1) {
      record = scheduleNextReview(record, "easy", now + index);
    }
    expect(record.ease).toBeLessThanOrEqual(5);
    expect(record.ease).toBeGreaterThanOrEqual(1.3);
  });

  it("caps long review intervals at ten years", () => {
    const result = scheduleNextReview(
      { dueAt: now, intervalDays: 3000, repetitions: 10, ease: 5, updatedAt: now },
      "easy",
      now,
    );
    expect(result.intervalDays).toBe(3650);
    expect(result.dueAt).toBe(now + 3650 * 24 * 60 * 60 * 1000);
  });

  it("normalizes schedules saved before the update timestamp was introduced", () => {
    const normalized = normalizeReviewSchedule({
      Hallo: { dueAt: now, intervalDays: 1, repetitions: 1, ease: 2.5 },
      invalid: { dueAt: "tomorrow" },
      outsideRange: { dueAt: now, intervalDays: 99999, repetitions: 1, ease: 2.5 },
    });
    expect(normalized.Hallo.updatedAt).toBe(0);
    expect(normalized.invalid).toBeUndefined();
    expect(normalized.outsideRange).toBeUndefined();
  });

  it("merges local and remote schedules per word using the latest update timestamp", () => {
    const local: ReviewSchedule = {
      Hallo: { dueAt: now + 1, intervalDays: 2, repetitions: 2, ease: 2.5, updatedAt: 300 },
      Danke: { dueAt: now + 2, intervalDays: 1, repetitions: 1, ease: 2.5, updatedAt: 100 },
    };
    const remote: ReviewSchedule = {
      Hallo: { dueAt: now + 3, intervalDays: 3, repetitions: 3, ease: 2.5, updatedAt: 200 },
      Danke: { dueAt: now + 4, intervalDays: 4, repetitions: 4, ease: 2.5, updatedAt: 400 },
      Tschüss: { dueAt: now + 5, intervalDays: 5, repetitions: 5, ease: 2.5, updatedAt: 500 },
    };
    const merged = mergeReviewSchedules(local, remote);
    expect(merged.Hallo.updatedAt).toBe(300);
    expect(merged.Danke.updatedAt).toBe(400);
    expect(merged["Tschüss"].updatedAt).toBe(500);
  });
});
