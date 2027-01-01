export type ListeningDialogueLine = {
  speaker: string;
  german: string;
  english: string;
};

export type ListeningChoice = { id: string; label: string };
export type ListeningQuestion = {
  line: ListeningDialogueLine;
  options: ListeningChoice[];
  correctOptionId: string;
};

export function buildListeningQuestions(lines: ListeningDialogueLine[]): ListeningQuestion[] {
  return lines.map((line, index) => {
    const candidates = [line, ...lines.filter((_, candidateIndex) => candidateIndex !== index)];
    const unique = candidates.filter(
      (candidate, candidateIndex) =>
        candidates.findIndex((item) => item.english === candidate.english) === candidateIndex,
    ).slice(0, 3);
    const offset = unique.length ? index % unique.length : 0;
    const ordered = [...unique.slice(offset), ...unique.slice(0, offset)];
    const options = ordered.map((candidate, optionIndex) => ({
      id: String(optionIndex),
      label: candidate.english,
    }));
    const correctOption = options.find((option) => option.label === line.english);

    return {
      line,
      options,
      correctOptionId: correctOption?.id ?? options[0]?.id ?? "",
    };
  });
}
