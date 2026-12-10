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
export const SAY = [];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Someone wants half an hour of your time. Here, they just pick one.",
  "02": "This is Book: self-hosted booking, for people and for agents.",
  "04": "Visitors see open times in their own time zone, by month or week, for thirty minutes or an hour.",
  "05": "They leave a name and a topic, and the time is held at once, so nobody else can take it.",
  "06": "Each request gets a private link, where the guest watches it wait, then turn to confirmed.",
  "08": "Behind the page, your agent does the calendar work. It publishes your busy times, then checks each request, sends the invite, and confirms.",
  "09": "Book turns those busy times into open slots with a few rules: your hours, a buffer, some notice, three weeks ahead.",
  "10": "Any agent or script can do it, over plain HTTP with a bearer token. Without one, the answer is: not found.",
  "11": "If the agent goes quiet for a hundred and fifty minutes, Book pauses, and offers nothing until it publishes again.",
  "12": "It all runs as one small Node process: no dependencies, no build step, just JSON files written atomically, in Docker.",
  "13": "Your link, your hours, your agent. Book: self-hosted booking, for people and agents.",
};
