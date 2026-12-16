// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["greyed-out", "grade out"], // the same sounds, but the d is heard
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["main", "maine"], // the same sounds
  ["greyed", "grayed"], // the American spelling
  ["greyed", "gray"], // "greyed out": the d runs into the vowel after it, as in speech
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // The open
  "01": "This box is greyed out. You can't type in it. But click, and a cursor blinks as if you could. It's a small mistake in Chrome, and someone has a fix. How does one change get into Chrome?",
  "02": "The fix adds one question to the code: is this box turned off? But nobody can simply put it in. Everyone shares one copy of the code, called main, and about nine hundred changes go in every day.",
  "03": "So the fix starts as a proposal, and must pass a set of rules. The rules are files, kept in that same copy, beside the code.",
  // I. Checked
  "05": "First, people must agree. One file lists who may approve a change here. The author is on it, but still needs a second person's yes.",
  "06": "But people can't try every kind of computer. So other files describe jobs for machines, over twelve hundred in all. This fix must pass thirty-two of them.",
  "07": "Each job gets its own copy of main, plus the fix. What should it build, and what should it test? It looks in that same copy. So the rules travel with the code.",
  "08": "Add up all that testing, and it comes to six days. Shared out among many machines, it was over in sixty-seven minutes.",
  "09": "But three tests failed. Was it the fix? One ran again, and failed again. So the machine took the fix out and rebuilt Chrome. The test still failed, so the fix wasn't to blame.",
  "10": "The other two are known to fail at random, like twenty thousand others. If every failure counted, almost nothing would ever get in.",
  "11": "Then the second person said yes. Three minutes later, the fix was in main.",
  // II. Released
  "13": "But main isn't the Chrome you use. It changes every minute or two, and you can't ship what won't hold still. So every two weeks, a snapshot of it is set aside. That's a release branch.",
  "14": "The fix made it in, with two days to spare. The rules came too, because they're files. One of them now says: this is a release. So only a fifth of those jobs are left.",
  "15": "For a few weeks the branch gets repairs, but nothing new. Then it goes out to everyone. Same page, same click: the box stays quiet.",
  // III. Missed
  "17": "So how did the mistake get in? The same way. An earlier change put a cursor in boxes you can only read, and by accident in greyed-out ones. It was turned back seven times, but no test checked for that.",
  "18": "Rules only catch what somebody thought to write down. So the fix brought its own test: click in a greyed-out box, and expect no cursor. It's in main now, and every later change here must pass it.",
  // The close
  "19": "So how does one change get into Chrome? It passes the rules that travel with the code. And a good one leaves a new rule behind.",
};
