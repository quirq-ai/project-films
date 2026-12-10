// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Respellings are voice specific: Innernet's
// ElevenLabs narrator needed
//   ["Innerpedia", "Innerr-pedia"], ["Innernet", "Inner-net"], ["README", "read me"]
// and plain "Innernet" from Kokoro's bf_lily came back from the transcriber as "In and it".
export const SAY = [
  ["XO's", "ex-oh's"],
  ["XO", "ex-oh"],
  ["buildx", "build-ex"],
  ["Dockerfile", "Docker file"],
  ["env", "environment"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // "ex-oh" is how XO is said; the transcriber writes it as one word.
  ["XO", "exo"],
  ["XO's", "exo's"],
  // one word on screen, two as heard: the same sound
  ["launchpad", "launch pad"],
  ["Launchpad", "launch pad"],
  ["Dockerfile", "docker file"],
  ["buildx", "build ex"],
  // the transcriber's spelling of the name
  ["Claude", "claud"],
  // "env" is read out in full
  ["env", "environment"],
];

// A respelling matches a whole word, which may start with a dot (".env").
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`(?<![\\w.])${esc(w)}(?!\\w)`, "g"), s), text);

export const LINES = {
  "01": "Deploy this to XO. From that one sentence, Claude takes your project all the way to a live URL.",
  "02": "This is the XO plugin for Claude Code. Two commands install it; then Claude deploys and runs apps on XO Launchpad.",
  "04": "It adds five slash commands, and a launchpad skill that loads on its own when you ask in plain words.",
  "05": "Claude starts every session with a doctor: the Launchpad CLI, your sign-in, Docker and buildx, checked in one call that changes nothing.",
  "06": "No Dockerfile? Claude writes one from six recipes, with an ignore file that keeps your environment secrets out of the image.",
  "07": "Then one helper creates the app, builds it for Linux, pushes it to XO's registry, and waits until the release is ready.",
  "08": "It answers in one JSON object, and Claude replies with the URL, the status and the release number.",
  "10": "Launchpad shows a new app's push password once. The helper writes it straight into that app's own Docker config, never printing it.",
  "11": "Your keychain and Docker logins stay untouched, and Claude is told to ask before stop, rollback, delete, env replacement or credential rotation.",
  "12": "Eleven tests run the real helper against stand-ins for Launchpad and Docker, and fail if a password is ever printed.",
  "13": "One sentence in, a live URL out, and no password in the chat. The XO plugin for Claude Code.",
};
