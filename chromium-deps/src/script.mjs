// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["PDFium", "PD effium"], // P, D, EFF-ee-um: one word, with the ending of Chromium
  ["reclient", "re-client"],
  ["Siso", "sheeso"], // its makers say it like the herb, shiso
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["PDFium", "PDF"], // said "P, D, EFF-ee-um": the transcriber does not know the name
  ["PDFium's", "PDFs"],
  ["PDFium", "PD ephium"],
  ["PDFium", "PD efium"],
  ["reclient", "re client"],
  ["Siso", "she so"], // how its makers say it
  ["eighty thousand", "80,000"], // the same number, written in digits
  ["a", "one"], // "a hundred and six", written as "one hundred and six"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // The open
  "01": "Open a scanned letter in Chrome, and a separate project draws the page. Its name is PDFium, and there are hundreds more inside. How do you build one browser from hundreds of projects?",
  "02": "The trouble is, they keep changing. If everyone just took the newest of each, two people starting ten minutes apart would build two different browsers.",
  // I. The file
  "04": "So every version is written down, in one long file. This line is PDFium's: forty digits that stand for one exact copy of its code. Follow the file, and every machine gets the same copy.",
  "05": "But a written version goes stale. On the second of December, PDFium learned to open some scans twice as fast. Chrome's file still named the older copy.",
  "06": "So the next morning, a robot changed that one line: forty digits out, forty digits in. That day alone, robots changed the file more than a hundred and seventy times.",
  // II. The shelf
  "08": "But does Chrome still work with the new PDFium? To find out, you first have to compile eighty thousand files: turn each one from code into something a computer can run. On a laptop, that's a whole working day.",
  "09": "But only PDFium is new. Nearly everything else has been compiled before, on some machine. So give each finished piece a name, made from what goes in: the command, the compiler, and every file it reads.",
  "10": "You know that name before you do the work. So first, look on a shared shelf. If the piece is there, take it. Here the file pays off: same versions, same names, on every machine.",
  "11": "So before each file, someone asks: has anyone compiled this already? First a helper called goma asked, in a language of its own. Then reclient asked, in an open one, so any company could answer. Now the build program, Siso, asks for itself.",
  "12": "How many files did the build have to compile that morning? Out of eighty thousand, a hundred and six. A hundred of those were PDFium's.",
  "13": "The whole build took four and a half minutes. Thirty-four minutes after that one line changed, the new PDFium was in.",
  // III. The empty shelf
  "15": "But the file lists the compiler too, and the compiler is part of every name. Eight days later, that entry changed, and nothing else. New compiler, new names: seventy-three thousand files had to be compiled.",
  "16": "At home, your first build is always like that. Anyone can copy the file, and the open code it points to. But Chrome's own shelf is by invitation, and yours starts out empty.",
  // The close
  "17": "So how do you build one browser from hundreds of projects? Write every version down in one file, and never compile the same thing twice.",
};
