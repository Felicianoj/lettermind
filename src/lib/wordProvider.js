import { PT_WORDS } from "../data/ptWords";
import { normalizeWord, isValidWord } from "./wordFilters";

const API_URL = "https://random-word-api.herokuapp.com/word";

function withTimeout(promiseFactory, ms = 5000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return promiseFactory(ctrl.signal).finally(() => clearTimeout(t));
}

async function fetchRandomWord() {
  return withTimeout(async (signal) => {
    const res = await fetch(API_URL, { signal });
    if (!res.ok) throw new Error("api_failed");
    const data = await res.json(); // ex: ["example"]
    return Array.isArray(data) ? data[0] : "";
  });
}

function pickFromList({ minLen, maxLen, exclude }) {
  const candidates = PT_WORDS.map(normalizeWord).filter((w) =>
    isValidWord(w, { minLen, maxLen }),
  );
  if (candidates.length === 0) return "codigo";
  if (!exclude) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }
  const normalizedExclude = normalizeWord(exclude);
  // Try a few times to avoid immediate repeats; fall back if list is tiny.
  for (let i = 0; i < 10; i += 1) {
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick !== normalizedExclude) return pick;
  }
  return candidates[Math.floor(Math.random() * candidates.length)];
}
export async function getWord({ minLen, maxLen, exclude }) {
  try {
    const raw = await fetchRandomWord();
    const word = normalizeWord(raw);
    if (isValidWord(word, { minLen, maxLen }) && word !== normalizeWord(exclude)) {
      return word;
    }
  } catch (_) {}
  return pickFromList({ minLen, maxLen, exclude });
}
