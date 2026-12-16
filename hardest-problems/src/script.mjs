// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["Riemann", "Ree-mahn"],
  ["NP-hard", "N-P hard"],
  ["NP", "N-P"],
  ["1859", "eighteen fifty-nine"],
  ["1967", "nineteen sixty-seven"],
  ["2026", "twenty twenty-six"],
  ["167", "a hundred and sixty-seven"],
  ["papers use", "papers yooze"], // left alone, it was said like the noun
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Riemann", "Remon"], // said "REE-mahn", which the transcriber spells its own way
  ["Riemann's", "Remon's"],
  ["Hooley", "Hooly"],
  ["Hooley", "Hooli"],
  ["NP", "N P"], // two letters
  ["2026", "20 26"], // years and numbers, heard as they are said
  ["1967", "19 67"],
  ["1859", "18 59"],
  ["167", "a hundred and 67"],
  ["two", "too"], // homophones
  ["", "and"], // added by the transcriber after the last word of 15, where the take is silent
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Which unsolved problem would change mathematics the most? In August 2026, all ten of these were open. To rank them, we need something to count. Start small: divide one by seven.",
  "02": "The digits repeat after six, the longest run that seven allows. Seventeen goes its full distance too, and so does nineteen. Do primes like these ever run out?",
  "03": "In 1967, Christopher Hooley proved that they never do. But his proof starts with an if: if primes are spread the way Riemann guessed in 1859. Nobody had proved that guess, the Riemann hypothesis.",
  "04": "Mathematicians do this all the time: build on a guess, and write the if down. So count the ifs. Each is a result that moves when a problem falls.",
  "06": "First, the famous puzzles anyone can state. Take seven: triple it and add one if it's odd, cut it in half if it's even. Does every number end at one? And do primes two apart ever run out?",
  "07": "We went through the open library where mathematicians post papers. Each dot is one result that waits. The puzzles hold thirty. So fame is a poor guide.",
  "08": "Is usefulness a better guide? Two problems come from physics: can a smooth flow suddenly break down, and does the nuclear force rest on solid mathematics? Physicists never waited for answers, so few results do.",
  "09": "What gathers ifs is a bridge between parts of the map. One ties shapes to equations, one ties curves to counting, and one ties numbers to symmetry. Here the dots come in dozens.",
  "10": "The busiest bridge ties adding to multiplying. One plus forty-eight is forty-nine, and the only primes inside are two, three and seven. Sums that tidy should be rare, and eighty-four results wait on that.",
  "11": "Then comes the guess that Hooley needed. Every whole number is built from primes, so more than eight hundred results wait on it. That is four times the other eight together.",
  "13": "That autumn, they began to fall. In November, a mathematician working with an AI proved Riemann's guess. In December came the wider form that Hooley needed. His if is gone: primes like seven never run out.",
  "14": "Computers checked every step in minutes. Finding the proof had taken 167 years. Is finding really harder than checking? That is the last of the ten: P versus NP.",
  "15": "People needed that if so often that it became one word. Call a task NP-hard, and you say: no fast method, unless P equals NP. Nearly ten thousand papers use that word.",
  "16": "Counting has a limit. It sees what waits for an answer, not what a proof teaches. The Riemann proof is checked, but people are still learning why it's true.",
  "17": "So which unsolved problem would change mathematics the most? Today, by this count, P versus NP. Don't rank them by fame, or by use. Rank them by how much else moves when they fall.",
};
