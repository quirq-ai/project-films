// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs) and by ear for words with two sounds (scripts/sounds.mjs).
export const SAY = [];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["disk", "disc"], // one sound, two spellings
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Cards: 06 The words and the work, 10 Taking back, 14 Asking again.
export const LINES = {
  "01": "You ask Codex for one small change, and it changes too much. So you take the message back. What goes back?",
  "02": "Codex is a helper you type to, and it works on your files. This file is a plan for a day at the lake: breakfast at eight, a swim at ten, lunch at twelve.",
  "03": "First Codex writes you a packing list, and that's fine. Then you type: move it an hour later. You mean lunch. It moves the whole day.",
  "04": "So you press Escape twice, then Enter. Your words jump back into the box, and its answer is gone, as if you'd never asked.",
  "05": "But lunch is still at one. One small line even tells you: file changes are unchanged. Why take back the words, and leave the work?",
  "07": "Because they are kept in different places. The plan is your file. The conversation is a file too, one of Codex's own, on your disk, and it grows line by line.",
  "08": "Codex calls it a thread. One message, and all that comes of it, is a turn. Each thing that happens is an item: your words, a look at the plan, the change.",
  "09": "So the change is on the thread too. But that item is only a note: lunch was at twelve, now it's at one. The note is not the plan.",
  "11": "Taking a message back touches only the thread. You would think it cuts off the last turn. It cuts nothing.",
  "12": "Instead, it starts a new file, and the first line says: read the old one, up to here. We compared the old file before and after. Not one byte had changed.",
  "13": "So the turn you took back still hangs there, a loose end. Codex just stops reading before it.",
  "15": "Now you ask again, in better words: move lunch an hour later. Nothing Codex reads tells it about the first try.",
  "16": "So it opens the plan, finds lunch at one, and moves it to two. That makes two moves, and Codex knows of one.",
  "17": "Then you ask for the old times back. But the oldest on its thread are nine, eleven, and one. Eight, ten, and twelve hang on the loose end.",
  "18": "So, back to the first mistake. This time, leave the message where it is, and say what you meant: only lunch, put the others back. The thread still holds the old times, so Codex can.",
  "19": "But it can only put back what it wrote down. If it deletes a list of friends it never opened, the thread holds the command, not the names. So keep your own copy.",
  "20": "So you take the message back. What goes back? What Codex knows. Not what it did.",
};
