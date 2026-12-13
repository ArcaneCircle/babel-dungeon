import { PAIRS } from "~/lib/constants";

// Shared array, mutated in-place by initializeSentences()
export const SENTENCES: string[] = [];
let meaningToSentences = new Map<string, Set<string>>();

export type TextMarker = "feminine" | "masculine" | "formal";

const markerPattern = /^(♀︎|♀|♂︎|♂|👔)\s*/u;

export function parseTextMarker(value: string): {
  text: string;
  marker?: TextMarker;
} {
  const match = value.match(markerPattern);
  if (!match) return { text: value };

  const marker = match[1].startsWith("♀")
    ? "feminine"
    : match[1].startsWith("♂")
      ? "masculine"
      : "formal";
  return { text: value.slice(match[0].length), marker };
}

/**
 * Loads the sentences for a learning language, "<learn>-<known>".
 * If the data file is named "<known>-<learn>" the sentences are inverted.
 */
export async function initializeSentences(learningLang: string) {
  const [learn, known] = learningLang.split("-");
  let data: string[] = [];
  if (learn && known) {
    const direct = PAIRS.indexOf(`${learn}-${known}`) !== -1;
    const pair = direct ? `${learn}-${known}` : `${known}-${learn}`;
    const resp = await fetch(`data/${pair}.json`);
    if (!resp.ok) throw new Error(`failed to load ${pair}: ${resp.status}`);
    data = await resp.json();
    if (!direct) data = invertSentencesArray(data);
  }
  meaningToSentences = buildMeaningToSentencesMap(data);
  SENTENCES.length = 0;
  // loop instead of push(...data) to avoid argument limit with large arrays
  for (let i = 0; i < data.length; i++) SENTENCES.push(data[i]);
}

/**
 * Returns every sentence that has the given meaning. When a current sentence
 * is provided, it is kept first so the revealed card starts with the entry
 * the player was originally looking at.
 */
export function getSentencesForMeaning(
  meaning: string,
  currentSentence?: string,
): string[] {
  const matches = meaningToSentences.get(meaning.trim());
  if (!matches) return currentSentence ? [currentSentence] : [];

  const sentences = Array.from(matches);
  const current = currentSentence?.trim();
  const currentIndex = current ? sentences.indexOf(current) : -1;

  if (currentIndex > 0) {
    sentences.unshift(...sentences.splice(currentIndex, 1));
  } else if (currentIndex === -1 && currentSentence) {
    sentences.unshift(currentSentence);
  }

  return sentences;
}

/**
 * Inverts a sentences array from <learn>-><known> to <known>-><learn>
 * Groups sentences by their shared meanings.
 *
 * Example:
 * Input:  ["S1\tM1|M2", "S2\tM1|M3"]
 * Output: ["M1\tS1|S2", "M2\tS1", "M3\tS2"]
 */
function invertSentencesArray(sentences: string[]): string[] {
  const sentenceMap = buildMeaningToSentencesMap(sentences);

  // Convert the map to an array of strings in the same format
  return Array.from(sentenceMap.entries()).map(
    ([meaning, matchingSentences]) => {
      return `${meaning}\t${Array.from(matchingSentences).join("|")}`;
    },
  );
}

function buildMeaningToSentencesMap(
  sentences: string[],
): Map<string, Set<string>> {
  const sentenceMap = new Map<string, Set<string>>();

  for (const line of sentences) {
    const [sentence, meaningsStr] = line.split("\t");
    if (!sentence || !meaningsStr) continue;

    const meanings = meaningsStr.split("|");
    for (const meaning of meanings) {
      const trimmedMeaning = meaning.trim();
      if (!trimmedMeaning) continue;

      if (!sentenceMap.has(trimmedMeaning)) {
        sentenceMap.set(trimmedMeaning, new Set());
      }
      sentenceMap.get(trimmedMeaning)!.add(sentence.trim());
    }
  }

  return sentenceMap;
}
