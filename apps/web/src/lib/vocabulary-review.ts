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
  updatedAt: number;
};

export type ReviewSchedule = Record<string, ReviewRecord>;

export function normalizeReviewSchedule(value: unknown): ReviewSchedule {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const normalized: ReviewSchedule = {};
  for (const [word, item] of Object.entries(value)) {
    if (!word.trim() || !item || typeof item !== "object" || Array.isArray(item)) continue;
    const record = item as Record<string, unknown>;
    if (
      typeof record.dueAt !== "number" ||
      typeof record.intervalDays !== "number" ||
      typeof record.repetitions !== "number" ||
      typeof record.ease !== "number" ||
      record.dueAt < 0 || record.dueAt > 4102444800000 ||
      record.intervalDays < 0 || record.intervalDays > 3650 ||
      record.repetitions < 0 || record.repetitions > 100000 ||
      record.ease < 1.3 || record.ease > 5
    ) continue;
    normalized[word] = {
      dueAt: record.dueAt,
      intervalDays: record.intervalDays,
      repetitions: record.repetitions,
      ease: record.ease,
      updatedAt: typeof record.updatedAt === "number" ? record.updatedAt : 0,
    };
  }
  return normalized;
}

export function mergeReviewSchedules(local: ReviewSchedule, remote: ReviewSchedule): ReviewSchedule {
  const merged: ReviewSchedule = { ...remote };
  for (const [word, localRecord] of Object.entries(local)) {
    const remoteRecord = merged[word];
    if (!remoteRecord || localRecord.updatedAt >= remoteRecord.updatedAt) {
      merged[word] = localRecord;
    }
  }
  return merged;
}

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
  const current = previous ?? { dueAt: 0, intervalDays: 0, repetitions: 0, ease: 2.5, updatedAt: 0 };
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

  intervalDays = Math.min(3650, intervalDays);

  return {
    dueAt: Math.min(4102444800000, now + intervalDays * 24 * 60 * 60 * 1000),
    intervalDays,
    repetitions,
    ease: Math.min(5, ease),
    updatedAt: now,
  };
}
