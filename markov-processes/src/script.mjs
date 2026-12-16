// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [["they read before", "they red before"], ["pages read in", "pages red in"]];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote]. The voice says "three hundred million"; the
// captions show 300 million.
export const ACCEPT = [["300", "three hundred"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Someone is reading about tigers on Wikipedia. What will they open next? You'd guess lions, and you never asked what they read before. So how much of the past do you need to guess what comes next?",
  "02": "There's an old bet that says none. All you need is now: the page they have open. That bet helped to build Google, and one button in your browser can beat it.",
  "04": "A bet needs odds, so count real clicks. In November, the tiger page sent nineteen hundred of them to these four. Forty-five in a hundred went to the lion, only four to the cheetah.",
  "05": "Do the same for all five pages, and you have a table, one row for each. It never asks how a reader arrived. It only asks where they are now, and that's called the state.",
  "07": "The bet buys a look ahead. Few go straight from the tiger to the cheetah. But in two clicks, there are three ways: by the lion, the leopard or the jaguar. The second click never asks where they started, so multiply along each way, and add. Four in a hundred becomes fifteen.",
  "08": "Do that for every pair of pages, and you've multiplied the table by itself. Do it again, and you see four clicks ahead. Again, eight. Again, sixteen. By then, you can't tell the rows apart. This walk, called a Markov chain, has forgotten where it began.",
  "09": "So what's left is how often each page gets visited in the long run. Here, the leopard wins. In 1998, Google's founders ranked the web this way, with one imaginary reader. Over 300 million links, the scores settled in about fifty rounds.",
  "11": "But are real people like that? Researchers tested the bet on Wikipedia. On more than nine pages in ten, where readers came from says hardly anything about where they'll go. So far, it holds.",
  "12": "But that test only followed links. Take any three pages read in a row. Thirteen times in a hundred, the third is the first again. People go back. Google's reader never did.",
  "13": "So take two people on the leopard page, one from the tiger, one from the cheetah. Both press Back, and they part. Same page, different futures, and the bet loses.",
  "14": "Unless you describe now better: this page, and the one before it. Five rows become twenty, and those two no longer share one. The bet is on again.",
  "15": "But you can go back twice, so keep one more. Each page you keep makes the table four times longer. Ten make five million rows, with only six thousand clicks to fill them. Keep everything, and you're back to needing the whole past.",
  "16": "So look for the shortest description of now that still guesses well. How much of the past do you need? None, if you describe now well enough. That's the bet.",
};
