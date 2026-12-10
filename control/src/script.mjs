// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["Ed25519", "Ed twenty-five five nineteen"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Ed25519", "ed 25 5 19"], // the respelling, heard as digits
  ["byte", "bite"], // a homophone
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A command needs to run on a machine with every port closed. And you want those ports to stay closed.",
  "02": "This is control. A controller signs the jobs, a controlled node runs them, and neither one opens a port.",
  "04": "Neither side calls the other. Both reach out to a shared queue, a private git repository or a folder, which the node checks every fifteen seconds.",
  "05": "The command travels as a small file: the program and its arguments, an expiry, and an Ed25519 signature over all of it.",
  "06": "The answer comes back the same way, signed by the node. Change one byte of it, and your laptop refuses it.",
  "07": "Here it is on this Mac: an echo, a listing, and a command the node never allowed, refused with a reason.",
  "08": "All the while, the node listens on no port at all, and every job and every answer becomes a commit.",
  "10": "Before anything runs, the node asks: has it run before? Is it signed by a key it trusts? Still fresh? Cancelled? Allowed by its policy?",
  "11": "Then it runs with no shell, a fresh environment and a timeout, and known tokens are blacked out before the output leaves.",
  "12": "Its tests check each of these refusals, and on this Mac, all fifty-three of them pass.",
  "13": "The ports stay closed. control: run commands on a remote machine, without opening a port on it.",
};
