// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["XO", "X O"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Liveblocks", "live blocks"], // the same sound, with "live" as in "alive" (the voice's alphabet: lˈaɪvblɑːks)
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Three AI agents are getting a night market ready. Two people are watching their list of jobs. Tom's screen says the poster is done. Nina's, at the same moment, says it isn't. How do you keep all five on the same page?",
  "02": "The list itself isn't confused. It's one small file, and all three agents go by it. Only one program holds the pen: XO Space, the app on both screens.",
  "03": "But a screen only shows a copy, from the last time it asked. Each one asks every thirty seconds, by its own clock. So in our own tries, for ten seconds on average, two screens gave two answers.",
  "05": "They could ask every second, but nearly every answer would be: nothing new. So turn it round. Put everyone who's watching in one room, and when the file changes, say so once.",
  "06": "But XO Space has no such room. Today, it has the file, and screens that keep asking. The room is only a proposal, so we built a small one to try it.",
  "07": "On its wall hangs a board, with the list on it. When the poster is done, the board turns, and everyone sees it together.",
  "09": "But now there are two lists: the file, and the board. Nina sees a wrong date on the poster, and wants it made again. So she reaches up, and turns the board back to waiting.",
  "10": "Now everyone in the room agrees. And nobody starts. The agents go by the file, and the file still says done. We waited ten minutes. A room can make people agree. It can't make them right.",
  "11": "So the proposal has one rule. In the room you can look, and you can leave a note. Only XO Space writes on the board, and only what the file says. That makes the board a mirror.",
  "12": "This time, Nina leaves a note: the date is wrong. XO Space takes it to the agent, like any other message. The agent starts again, the file changes, and the board turns. Now all five are on the same page.",
  "14": "But the room would be rented, from a company called Liveblocks. A copy of the list leaves your computer. And two people who start watching on a Monday could use up a month of free minutes by Thursday.",
  "15": "When the minutes run out, the room goes dark. But nothing is lost, because the truth was never in there. The agents work on, both screens go back to asking, and a new room fills up from the file.",
  "16": "So how do you keep two people and three agents on the same page? Put everyone who's watching in one room, and keep the truth in one place. The room is a mirror, never a second pen.",
};
