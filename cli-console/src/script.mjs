// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs): the series voice.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by transcribing it back
// (node scripts/stt-check.mjs).
export const SAY = [
  ["cli", "CLI"],
  ["PATH", "path"],
];

// Differences the hearing check may report that are right as spoken: [written, heard].
// "JSON" is said "jay-son" and "weekly" sounds the same as "weakly": both are right as spoken.
export const ACCEPT = [
  ["JSON", "jason"],
  ["weekly", "weakly"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Your command-line tools already document themselves. Here is git status, describing its own options in its manual page.",
  "02": "cli console turns that help into forms you can fill in, and runs a command only after you review it.",
  "04": "It lists the programs on your PATH. Pick one, and its console is generated the first time you open it.",
  "05": "Familiar tools are asked for their help. Anything else is only read from its manual page, and never started.",
  "06": "Each flag becomes a switch or a field. git status gets fifteen from its manual page, saved until git changes.",
  "08": "Switch on short and branch, and the exact command is written out. Nothing runs until you review it and confirm.",
  "09": "The console answers only this machine. Each preview is used once, then the program starts directly, with no shell.",
  "10": "The real output comes back, and a list of JSON records becomes a table: here, the beds watered weekly.",
  "11": "Known interpreters, sign-ins and interactive programs never run here: you get the exact command, for your own terminal.",
  "12": "From the help already on your machine: cli console. Your command-line tools, in one local workspace.",
};
