// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["1995", "nineteen ninety-five"], // left alone, it came out as "nineteen hundred ninety-five"
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["V8", "V 8"], // a name, written apart
  ["1995", "19 95"], // the respelling, heard as two numbers
  ["V8's", "V eight's"],
  ["JavaScript", "java script"],
  ["add", "ad"], // homophones
  ["chip's", "chips"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "This code multiplies, then tests if x is above zero. But the computer runs the test first, and sometimes doesn't multiply at all. Who changed the order?",
  "02": "The answer is in a paper from 1995, with an odd idea: a program isn't a list of steps. It's only the steps, and what each one needs.",
  // I, The list
  "04": "Start with the list. The add needs the multiply's answer, so the multiply has to come before it. The test doesn't need it. And when the test fails, nothing does.",
  "05": "Still, most compilers, which turn your code into the chip's, keep the list. They cut it into boxes, with arrows between them. So the multiply sits in the first box, needed or not, until something moves it.",
  // II, The sea
  "07": "So the paper throws the list away. Every step becomes a circle, called a node, with a line to each thing it needs.",
  "08": "But some steps must wait, though no answer passes between them: neither return can happen until the test has decided. So those get a second kind of line, a thick one.",
  "09": "The multiply has no thick line. It needs x and y, the add needs it, and nothing else says when it runs. So it floats, and the picture is called a sea of nodes.",
  "10": "A chip still needs a list, though, so the last job is to write one. Each step goes after everything it needs, but as late as it can, so nothing runs before it's wanted.",
  "11": "Only the add wants the multiply, and the add comes after the test. So the multiply lands there too. Nobody moved it. It never had a place to move from.",
  // III, The shore (night)
  "13": "Now the price. V8, Chrome's JavaScript engine, has worked this way for over ten years. The order you saw at the start was its own, for decimals. Give it whole numbers, and the multiply goes back to the top.",
  "14": "The answer might not fit the small space V8 gives it. Then V8 falls back to slower code, at that exact step. So a step that can fail must keep its place.",
  "15": "So must one that reads or writes memory. In a real JavaScript program we ran, about three steps out of four had no choice.",
  "16": "And with no list to follow, the compiler itself gets lost. V8's team counted twenty visits to a node for each change.",
  "17": "So V8 is going back to boxes, and its team says compiling takes half as long. In the new version, the multiply comes first again, where you typed it.",
  "18": "But Java still uses the sea of nodes. There, a whole-number multiply can't fail: an answer that's too big just wraps around. So it floats. The idea pays off when most steps are free to move.",
  // the close
  "19": "So who changed the order? Nobody. There wasn't one yet. Keep only what each step needs, and the order becomes something you choose at the end.",
};
