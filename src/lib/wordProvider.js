import { PT_WORDS } from "../data/ptWords";
import { normalizeWord, isValidWord } from "./wordFilters";

const USED_BY_RANGE = new Map(); // key: "min-max" -> Set(words)

function getUsedSet(minLen, maxLen) {
  const key = `${minLen}-${maxLen}`;
  if (!USED_BY_RANGE.has(key)) USED_BY_RANGE.set(key, new Set());
  return USED_BY_RANGE.get(key);
}

function buildCandidates({ minLen, maxLen }) {
  const normalized = PT_WORDS.map(normalizeWord);
  const filtered = normalized.filter((w) => isValidWord(w, { minLen, maxLen }));
  return [...new Set(filtered)];
}

function pickFromList({ minLen, maxLen, exclude, used }) {
  const candidates = buildCandidates({ minLen, maxLen });
  if (candidates.length === 0) return "codigo";

  const normalizedExclude = normalizeWord(exclude);

  let available = candidates.filter(
    (w) => w !== normalizedExclude && !used.has(w),
  );

  if (available.length === 0) {
    used.clear();
    available = candidates.filter((w) => w !== normalizedExclude);
  }

  const pick = available[Math.floor(Math.random() * available.length)];
  used.add(pick);
  return pick;
}

export async function getWord({ minLen, maxLen, exclude }) {
  const used = getUsedSet(minLen, maxLen);
  return pickFromList({ minLen, maxLen, exclude, used });
}
