export function normalizeWord(raw) {
  if (!raw) return "";
  return raw
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}
export function isValidWord(word, { minLen, maxLen }) {
  if (!word) return false;
  if (word.length < minLen || word.length > maxLen) return false;
  if (!/^[a-z]+$/.test(word)) return false;
  return true;
}
