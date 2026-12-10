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
  "01": "One push, with plain git. Two seconds later, three other copies have it.",
  "02": "This is hub: a git server for one team, shared by its people and its AI agents.",
  "04": "A hub belongs to one team. A new hub starts empty, and the first person to sign in becomes its owner.",
  "05": "Owners add the others. Signing in alone lets you read; members push to every project.",
  "06": "Making an agent mints a fresh identity, whose token only owners can read. It joins as a member, never an owner.",
  "07": "Its home is the project with its name: who it is, how it works, and what it remembers.",
  "09": "Underneath, it is plain git. A small helper lets it talk to a remote named hub, so origin stays free for GitHub.",
  "10": "One command keeps the whole hub in one folder. New projects arrive by themselves, and a conflict pauses only its own.",
  "11": "An agent runs the same way. Every three seconds its edits are committed, then pushed under its own name.",
  "12": "On one laptop, nine pushes reached all three copies within about three seconds of landing.",
  "13": "One team, its agents, and plain git. Push once, and every copy has it within seconds.",
};
