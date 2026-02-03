import { useEffect, useMemo, useState } from "react";
import { getWord } from "../lib/wordProvider";
export function useHangmanGame(difficulty) {
  const [word, setWord] = useState("");
  const [guessed, setGuessed] = useState(() => new Set());
  const [wrong, setWrong] = useState(0);
  const [status, setStatus] = useState("loading"); // loading | playing | win | lose
  const { minLen, maxLen, maxWrong, hintCost } = difficulty;
  async function startNewGame() {
    setStatus("loading");
    const w = await getWord({ minLen, maxLen, exclude: word });
    setWord(w);
    setGuessed(new Set());
    setWrong(0);
    setStatus("playing");
  }
  useEffect(() => {
    startNewGame();
  }, [minLen, maxLen]);
  const masked = useMemo(() => {
    if (!word) return "";
    return word
      .split("")
      .map((ch) => (guessed.has(ch) ? ch : "_"))
      .join(" ");
  }, [word, guessed]);
  const isWin = useMemo(() => {
    if (!word) return false;
    for (const ch of word) if (!guessed.has(ch)) return false;
    return true;
  }, [word, guessed]);
  const isLose = wrong >= maxWrong;
  useEffect(() => {
    if (status !== "playing") return;
    if (isWin) setStatus("win");
    else if (isLose) setStatus("lose");
  }, [status, isWin, isLose]);
  function guessLetter(letter) {
    if (status !== "playing") return;
    if (!letter || guessed.has(letter)) return;
    setGuessed((prev) => new Set(prev).add(letter));
    if (!word.includes(letter)) setWrong((w) => w + 1);
  }
  function useHint() {
    if (status !== "playing") return;
    if (wrong + hintCost > maxWrong) return;
    const hidden = word.split("").filter((ch) => !guessed.has(ch));
    const pick = hidden[Math.floor(Math.random() * hidden.length)];
    if (!pick) return;
    setWrong((w) => w + hintCost);
    setGuessed((prev) => new Set(prev).add(pick));
  }
  return {
    word,
    masked,
    guessed,
    wrong,
    maxWrong,
    status,
    startNewGame,
    guessLetter,
    useHint,
    hintCost,
  };
}
