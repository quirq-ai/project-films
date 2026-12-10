// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Kokoro's phonemizer already says
// "Euler" as "Oiler"; it reads plain "Innernet" as "inner-nit", "iframe" as "if-rame" and
// 2713 as "two thousand seven hundred thirteen".
export const SAY = [
  ["Innernet", "Inner-net"],
  ["iframe", "eye-frame"],
  ["2713", "twenty-seven thirteen"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
// Kokoro says "Inner-net" (no t, phonemes checked), but the transcriber writes the common word
// "internet" for every spelling tried; Instants ends in "ts" and comes back as "instance" (the
// Instants film accepted the same pair); 2713 is said "twenty-seven thirteen"; "apps" and
// "app's" sound the same.
export const ACCEPT = [
  ["Innernet", "internet"],
  ["Instants", "instance"],
  ["2713", "27 13"],
  ["app's", "apps"],
  ["apps", "app's"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Innernet, Quitter and Instants, all running on your own machine, from one page.",
  "02": "This is Euler: one local server, and one home for all three apps.",
  "04": "Euler keeps no copy of the apps. It pins each one to a commit of its own repository, and a manifest says how to build it.",
  "05": "One Node server, on port 2713, serves them all, each under its own path. No proxy, no iframe.",
  "06": "Start mounts a build that already exists. Stop just removes the route, and the app stays ready for a restart.",
  "07": "On a fresh copy with nothing built, Home stays up, and says what each app needs.",
  "08": "Open is a plain link to the app's path, and every page gets the dock, showing only the running apps.",
  "09": "Euler: your apps, one home, one dock.",
};
