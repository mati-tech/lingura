export type VocabularyCard = {
  german: string;
  english: string;
  pronunciation?: string;
  note?: string;
};

export type ReviewRating = "again" | "hard" | "good" | "easy";

export type ReviewRecord = {
  dueAt: number;
  intervalDays: number;
  repetitions: number;
  ease: number;
};

export type ReviewSchedule = Record<string, ReviewRecord>;

export function getDueVocabulary(
  cards: VocabularyCard[],
  schedule: ReviewSchedule,
  now: number,
  reviewedGerman: string[] = [],
  includeAll = false,
): VocabularyCard[] {
  const reviewed = new Set(reviewedGerman);
  return cards
    .filter((card) => !reviewed.has(card.german))
    .filter((card) => includeAll || (schedule[card.german]?.dueAt ?? 0) <= now)
    .sort((a, b) => (schedule[a.german]?.dueAt ?? 0) - (schedule[b.german]?.dueAt ?? 0));
}

export function scheduleNextReview(
  previous: ReviewRecord | undefined,
  rating: ReviewRating,
  now: number,
): ReviewRecord {
  const current = previous ?? { dueAt: 0, intervalDays: 0, repetitions: 0, ease: 2.5 };
  let repetitions = current.repetitions + 1;
  let intervalDays = 1;
  let ease = current.ease;

  if (rating === "again") {
    repetitions = 0;
    intervalDays = 10 / (24 * 60);
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === "hard") {
    intervalDays = current.repetitions === 0 ? 1 : Math.max(1, current.intervalDays * 1.2);
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === "good") {
    intervalDays = current.repetitions === 0 ? 1 : current.repetitions === 1 ? 3 : Math.max(1, current.intervalDays * ease);
  } else {
    intervalDays = current.repetitions === 0 ? 4 : Math.max(4, current.intervalDays * (ease + 0.5));
    ease += 0.15;
  }

  return {
    dueAt: now + intervalDays * 24 * 60 * 60 * 1000,
    intervalDays,
    repetitions,
    ease,
  };
}
