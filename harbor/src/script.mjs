// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  // left alone, "a project uses" and "dev uses" get the noun's sound (YOO-sez). A transcriber
  // cannot hear the difference; the sounds sent to the voice show it.
  ["uses", "uzes"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["disk", "disc"], // the same sound, the other spelling
  ["Harbor", "harbour"],
  ["its", "it's"], // the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You deleted an image. Your registry says the project now uses nothing. So why is the disk still full?",
  "02": "An image is a program packed with all it needs, and a registry is where a team keeps its images. Harbor is a registry you run yourself. Here it holds one image, beacon, in a project called dev.",
  // 03: card, I. Written down twice
  "04": "Sending beacon to Harbor is called a push. It arrives as four files: two layers, the settings, and a list that names the other three.",
  "05": "On the disk, each file is named by a fingerprint of its own bytes, called a digest. The same bytes always get the same name, so they are kept only once.",
  "06": "But a fingerprint says nothing about whose image this is, what it is called, or who may download it.",
  "07": "So Harbor writes the push down a second time, as rows in a database. Four of them are claims: dev uses this file. What joins a row to its file is the digest.",
  "08": "Nearly everything Harbor tells you comes from those rows. To say how much space a project uses, it adds up the claims.",
  // 09: card, II. Deleted, and still there
  "10": "When beacon is ready, copy it into a second project, called release. Harbor adds a few rows, and stores not one byte of the image again.",
  "11": "So each project counts fifty megabytes, a hundred in all, while the disk holds only fifty.",
  "12": "Now delete beacon from dev. The claims go, so Harbor says the project uses nothing, and not one file is touched.",
  "13": "That is not a mistake. The other project still uses the very same files, so all dev can give up is its claim.",
  "14": "But delete the copy too. Now no project claims the files, and all four are still there, because a delete only ever touches the rows.",
  // 15: card, III. The night round
  "16": "Clearing the disk is a separate job, called garbage collection. It goes through the files Harbor has on record, and asks of each one: does any project still claim it?",
  "17": "But a push sends its layers first and its list last, so the newest files may belong to no image yet. That is why anything touched in the last two hours is left alone.",
  "18": "And nobody starts it for you. A new Harbor has no schedule for it, so the files stay until an administrator sets one, or runs it by hand.",
  "19": "Then the four files go, and the disk gets its fifty megabytes back.",
  "20": "One limit. Harbor believes its rows, even about trust. A signature should prove who made an image, but for Harbor a row is enough. Whether the signature is genuine is yours to check.",
  "21": "So the disk was still full because Harbor writes every push down twice: as files, and as rows, joined by a digest. You deleted the rows. The files wait for garbage collection.",
};
