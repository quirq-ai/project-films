// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["README", "read-me"],
  ["index.lock", "index dot lock"],
  ["reflog", "ref-log"],
  ["HEAD", "head"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["write", "right"], // homophones
  ["disk", "disc"],
  ["README", "read me"], // the respellings, heard as two words
  ["reflog", "ref log"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You type git commit, and your work is saved. But what did Git just write?",
  "02": "Two ideas run all of it. Git adds files that never change, then moves a small pointer to them.",
  "04": "Take a README that says hello. Git turns its contents into a forty-digit name, and stores it under that name. Same contents, same name, on every computer.",
  "05": "A folder is stored as a list of names, called a tree. The commit is a short note: who, when, why, and which tree. Two files, two folders, one note: five objects.",
  "06": "Change the README and commit again, and Git adds three more: the new file, a new list, a new note. The source folder didn't change, so the new list points at the old one.",
  "07": "Each commit also names the one before it. Change a letter in the first file, and every commit after it gets a new name. You can't edit the past, only replace it.",
  "08": "Keeping everything sounds expensive. But Git stores close versions as differences, and twenty-one years of its own history shrink from eight gigabytes to about a third of one.",
  "10": "So what is a branch? One tiny file, forty-one bytes long. It holds the name of a commit, and nothing else.",
  "11": "A file called HEAD says which branch you're on, and the index lists what your next commit will hold. A handful of files like these are all that ever changes.",
  "12": "Git never writes over them. It writes a new copy beside the old one, then renames it into place. A reader sees the old commit or the new one, never half.",
  "13": "That copy is also a lock. When Git says index.lock exists, another Git is at work, or one crashed and left it behind.",
  "15": "First, merging gets cheap. When two branches have both moved on, Git walks back from each tip to the commit they share.",
  "16": "Then it compares three versions by name. Where only one side changed something, it takes that side. If both changed the same lines, it asks you.",
  "17": "The merge adds just two objects: a list, and a note with two parents. Everything else was already there.",
  "18": "A push is the same two steps on another machine: send the objects it doesn't have, then ask it to move its pointer.",
  "19": "And mistakes? Throw the merge away, and Git just points the branch back a step. The commit is still in the store, and a log, the reflog, remembers its name for thirty days. One command brings it back.",
  "20": "Two limits. Work you never added was never stored, so Git can't bring it back. And by default it doesn't wait for the disk, so a power cut can lose your newest commits.",
  "21": "So that is a commit: a few new files that never change, and one small pointer, moved. Add, then point.",
};
