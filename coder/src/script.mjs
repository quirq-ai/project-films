// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["my-ws", "my W S"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["six twenty-eight", "628"], // the clock time 6:28, written in digits
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You press Create workspace, and a little later a computer is ready for your code. What happened in between?",
  "02": "The button belongs to Coder, open source software that teams run on their own servers: one program, one database. Let's follow one workspace, my-ws, for a day.",
  "04": "Just before nine, your click arrives, and nothing is built. The program writes three rows in the database: a workspace, its first build, and a job for somebody to do. Then it answers: created.",
  "05": "But a row can't build anything, so three workers wait inside the same program. A bell wakes them when a job is written. If the bell fails, nothing is lost: they look every thirty seconds.",
  "06": "One of them asks the database for the oldest job nobody has started. It gets yours, and in the same moment its name goes on the row.",
  "07": "Big teams run many workers, and several ask at once. So each one skips a row that somebody already holds. We tried twelve workers and three hundred jobs: none was taken twice. Without that rule, each job went to about five of them.",
  "09": "Now the building starts. Your worker opens the template, a text file that says what to make. A tool called Terraform makes it: a container, which is your new computer, and a disk for your files. The result goes back into the database, with a time to stop.",
  "10": "But nobody can reach into the new workspace: it opens no door. So it gets a copy of this same program from the server, starts it, and calls home.",
  "11": "Now you open a terminal in the workspace, with the same program on your laptop. The server checks that you're allowed, introduces the two ends, and steps aside. What you type goes straight across when it can, and is never a row.",
  "13": "At half past five you go home. Who turns the computer off? Nothing in the workspace is counting. Its stop time is one more cell in the database. It said five o'clock this morning, and it kept moving ahead while you stayed connected.",
  "14": "So once a minute, the server asks the database: whose time is up? More than five hundred times that day, it isn't yours. At six twenty-eight, it is.",
  "15": "But nothing is turned off yet. The server writes two more rows: a second build that says stop, and a job. A worker picks it up, just like this morning. The container goes, and the disk with your files stays.",
  "16": "But the rows are all the server knows. Say the database breaks at lunch, and last night's copy goes back in. Your workspace isn't in that copy. It keeps running, and nobody comes to turn it off.",
  "17": "So what happens after you press Create workspace? One program, one database, and every start and every stop is a row that somebody picks up.",
};
