// What the film shows of the lab, read from its record (lab/out.txt) when the film is built, so
// that no name, number or sentence on screen is ever typed from memory.
import fs from "node:fs";

const out = fs.readFileSync(new URL("../../lab/out.txt", import.meta.url), "utf8");
const seen = ["1-before-closing", "2-back-again", "4-escape-first"].map((f) => fs.readFileSync(new URL(`../../lab/screens/${f}.txt`, import.meta.url), "utf8")).join("\n");
const get = (re) => { const m = out.match(re); if (!m) throw new Error(`not in lab/out.txt: ${re}`); return m[1]; };
const real = (s) => { if (!out.includes(s) && !seen.includes(s)) throw new Error(`not in the lab's record: ${s}`); return s; };

export const NAME = get(/projects\/\.\.\.\/([0-9a-f-]{36})\.jsonl/);      // the session
export const COPY = get(/the copy, ([0-9a-f-]{36})/);                       // its fork
export const LINES = get(/lines in the file: (\d+), of which/);
export const MS = { you: get(/was in it (\d+) ms after Enter/), notes: get(/notes first\." was in it (\d+) ms/), page: get(/large letters\.' was in it (\d+) ms/), links: get(/its links\." was in it (\d+) ms/) };
export const OTHERS_N = Number(get(/everything but that file: (\d+) files/));
export const ASK = [real("Make a page for Ada's party."), real("She is turning ninety, so make the letters large.")];
export const SAID = [real("The page opens with her name."), real("Under it are the day and the hour.")];
export const STOPPED = real("Interrupted · What should Claude do instead?");
export const UNFINISHED = real("Background shell command didn't finish before the previous session ended");
export const WHY = real("Why are the letters so large?");
export const BECAUSE = real("Because you told me: She is turning ninety, so make the letters large.");
export const NOTFOUND = real("No conversation found with session ID:");
export const BLUE = real("Make it blue."), MAP = real("Add a map.");
export const BLUE_DONE = real("The page is blue now."), MAP_DONE = real("The page has a map now.");

// The talk as the file holds it: its line there, what kind it is, and its words. Steps are cut
// to their name and what they were given; the first sentence is broken over two lines by us.
const no = (what) => Number(get(new RegExp(`line +(\\d+) .*${what}`)));
export const TALK = [
  [no("Make a page"), "you", "Make a page for Ada's party. She is turning ninety,"],
  [null, "you", "so make the letters large."],
  [no("notes first"), "says", real("I'll read your notes first.")],
  [no("\\[Read\\]"), "step", "Read  notes.txt"],
  [no("Saturday"), "got", real("Saturday, four o'clock.")],
  [no("in large letters"), "says", real("Now the page, in large letters.")],
  [no("\\[Write\\]"), "step", "Write  party.html"],
  [no("File created"), "got", real("File created successfully")],
  [no("check its links"), "says", real("Now I'll check its links.")],
  [no("\\[Bash\\]"), "step", "Bash  sh check.sh"],
  [no("Command running"), "got", real("Command running in background")],
];
// The window as it stood when it was closed (lab/screens/1-before-closing.txt), its first line
// broken by us, the five lines of the page left out.
export const SCREEN = [
  ["ask", "Make a page for Ada's party. She is turning"],
  ["ask2", "ninety, so make the letters large."],
  ["says", real("I'll read your notes first.")],
  ["step", real("Read 1 file")],
  ["says", real("Now the page, in large letters.")],
  ["step", real("Write(party.html)")],
  ["says", real("Now I'll check its links.")],
  ["step", real("Ran 1 shell command")],
  ["lit", SAID[0]],
  ["lit", SAID[1]],
];
