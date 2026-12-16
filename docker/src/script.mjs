// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs). Plain, they came back as "dockered", "containered" and "runk".
export const SAY = [
  ["dockerd", "docker dee"],
  ["containerd", "container dee"],
  ["runc", "run see"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["dockerd", "docker d"], // the respellings, heard as a word and a letter
  ["containerd", "container d"],
  ["runc", "run c"],
  ["runc's", "run c's"],
  ["92 thousand", "92000"], // the same number, written in digits
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You type docker run, ask for a shell, and a moment later you seem to be inside a new computer. Docker calls it a container. But what is a container, really?",
  "02": "It has its own name, its own files, and only two programs running. But ask this new computer how long it has been on, and it says over four days.",
  "03": "So look from outside, at the machine it runs on. Linux lists everything running there: over two hundred processes, and one of them is your shell.",
  "04": "Inside, your shell is process number one. Outside, the same process is number ninety-two thousand and something.",
  "05": "So there is no new computer, just an ordinary process, and Linux shows it very little. But who told Linux to hide the rest?",
  "07": "Go back to the moment you press Enter. The docker you typed is the first of five programs, and it only asks. The one that answers is dockerd.",
  "08": "First comes a request to create the container. dockerd gives it an id and a folder, and writes it down. Nothing is running yet.",
  "09": "Then comes a request to start it. So dockerd writes a list: the program, its files, and how much of the machine it may see. The list goes to containerd.",
  "10": "containerd looks after every container here, so it gives yours a small helper, to stay with it until the end. The helper calls the fifth program, runc.",
  "12": "Hiding the rest is runc's job. It starts a copy of itself, which asks Linux for its own process list, its own network and its own name.",
  "13": "Then the copy trades the machine's files for the ones you asked for, and gives up most of its powers. It looks ready. But it stops at a gate.",
  "14": "Its own network is still empty. So dockerd plugs in a virtual cable, and only then says go.",
  "15": "Now the odd part. The copy doesn't start your shell. It turns into it: same process, same number, a different program. Your shell has never seen anything else.",
  "17": "Back at your prompt, only a tenth of a second has passed, because no new computer had to start. The one underneath had been on for four days.",
  "18": "That is also the limit. Every container here shares that one Linux, and Linux is the only wall between them. A separate computer is a stronger wall.",
  "19": "And the five programs? runc has already gone. Your shell's parent isn't docker, or dockerd, but the small helper, waiting for it to end.",
  "20": "Then type exit seven, and no computer shuts down. One process ends, and the helper passes its seven back up the line, to your own prompt.",
  "21": "So a container, really, is not a new computer. It is an ordinary process that can see very little, and docker run is five programs, passing it along.",
};
