// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["DiffsHub", "Diffs Hub"],
  ["But close", "But cloze"], // 12: the verb, not "near"; the hearing check cannot tell the two apart
  ["Close the", "Cloze the"], // 13: the same verb
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["DiffsHub", "diffs hub"], // the respelling, heard as two words
  ["DiffsHub", "diff's hub"], // sounds the same
  ["DiffsHub's", "diffs hub's"],
  ["drivers", "driver's"], // sounds the same
  ["browser's", "browsers"], // sounds the same
  ["kilometres", "kilometers"], // the same word, spelled the American way
  ["711", "7 hundred 11"], // the same number, half of it in words
  ["76 thousand", "76000"], // the same number, written in digits
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "Here is everything that changed in Linux in three and a half years: 711 megabytes of text. How do you open that in a browser tab?",
  "02": "The obvious way is to put every line on the page. But then each one is a piece the browser must build, place and keep, seen or not. On one laptop, a million took two and a half gigabytes of memory. This change has eighteen million.",
  "03": "Your screen, though, has room for about fifty. So draw only those. But which fifty? That depends on how far down you are, so the page must know where every line would be.",
  // I, Count it
  "05": "DiffsHub, made by a company called Pierre, works it out by counting. Every line there is twenty pixels tall, so a file's height is a sum: lines times twenty, plus the gaps. Nothing has to be drawn.",
  "06": "Each file starts where the one before it stops. So a running total gives every file its place, and the whole change its length: about a hundred kilometres of page.",
  "07": "So what's halfway down? Look at the middle file: is your place before it, or after? That rules out half. Do the same with the rest. Seventeen looks are enough for seventy-six thousand files.",
  "08": "Halfway down is a driver for a network card. The page draws what fits your screen, some spare lines, and nothing else. Scroll, and old lines go as new ones come. That's called virtualization.",
  // II, Move through it
  "10": "But to scroll a hundred kilometres, the page has to be a hundred kilometres tall. And Chrome stops at about nine.",
  "11": "So DiffsHub's page is a treadmill, three kilometres long. Near the end it puts you back more than two, and keeps count. The lines you're reading don't move.",
  "12": "Still, nobody would scroll that far. You pick a file from the list beside it: eighty-two thousand rows, so that's counted too. But close a folder, and every running total below it would be wrong.",
  "13": "So each folder keeps its own count: the rows it's showing. Close the drivers folder, and over thirty thousand rows disappear. Only two folders have to recount.",
  // III, While it loads
  "15": "But you can't count text that hasn't arrived, and this took a minute. So the page counts as it comes: each time a file ends, it's counted and added on.",
  "16": "So the first lines were on screen in under four seconds, as fast as for a change of two files. And the finished page is hardly bigger: sixteen hundred pieces, against fourteen hundred.",
  "17": "It isn't free. Every line is still read, and its text kept. That takes over a gigabyte, and DiffsHub says it sometimes crashes browsers on phones.",
  "18": "And your browser's Find box can't see a line that isn't drawn, so DiffsHub brings its own.",
  // the close
  "19": "So how do you open 711 megabytes in a browser tab? You don't draw it. You count it, and draw only the part you can see.",
};
