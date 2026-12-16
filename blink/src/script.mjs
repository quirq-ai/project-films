// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["uses", "uzes"], // 18: the verb ("each step uses"), which the voice says with the noun's sound
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["two hundred thousand", "200,000"], // the same number, written in digits
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // The open
  "01": "You click a question on a web page, and its answer opens. What you see is a picture, but the page is only text: words, and rules for them. How does a page become a picture?",
  "02": "Go back to the click. It ran one line of code, and drew nothing. It only marked this card as open. The picture is still the old one.",
  "03": "The new one is made mostly by Blink, a part of Chrome. It waits for the code to finish, then takes three main steps, always in the same order.",
  // I. Three steps
  "05": "First, what should things look like? The page has a rule: an open card shows its answer. So the answer gets a look: this font, this size. Step one: style.",
  "06": "But a look isn't a place. The answer's height depends on the size of its letters, so places come second. That's layout. The card grows, and everything below it moves down.",
  "07": "Now everything has a look and a place, so it can be painted. But the step called paint paints nothing. It writes a list: a border here, these words there.",
  "08": "That list is the last thing Blink makes. Another part of Chrome turns it into dots. A few thousandths of a second after the click, the new picture is ready.",
  // II. The lock
  "10": "Why so strict about the order? Because Chrome once wasn't. A step could look at anything, finished or not. So a rectangle could grow every time you switched one setting: layout had read its own old answer.",
  "11": "So now a step may use only finished work from the steps before it, and finished work is locked. What can't change is safe to keep. Nine hundred and ninety-nine cards moved down, and not one was measured again.",
  "12": "Scroll, and no step has to run: the list is already written. We froze the page's code in mid-scroll, for two seconds. The page kept moving: over a hundred new pictures, all from the old list.",
  // III. The price
  "14": "Being strict has a price. The page's code can stop halfway and ask: how tall is this card now? It has just changed, so nothing finished can answer. Style and layout must run at once.",
  "15": "Once is harmless. But open a thousand answers, asking each time, and layout runs a thousand times. The picture comes a fifth of a second late. Open them all first, ask afterwards, and it runs once.",
  "16": "A late picture is bad, and a wrong one is worse. Each step trusts the ones before it, so one mistake goes all the way to the screen.",
  "17": "So Blink hunts for mistakes early. Of over two hundred thousand files, nearly nine in ten belong to tests: a page, and what it should become.",
  // The close
  "18": "So how does a page become a picture? Step by step, always in the same order, and each step uses only finished work from the steps before it.",
};
