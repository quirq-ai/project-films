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
  ["qtube", "cue tube"], // the site's name, said as two words, as the tube film says it
  ["SKILL.md", "skill dot M D"], // plain, the voice paused after "skill" ("Inside skill. MD")
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["qtube", "q tube"], // said "cue tube" (SAY); the transcriber writes the letter
  ["Claude", "clawed"], // a homophone, as in the xo-cowork-api film's check
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Make an explainer film for this repo. One plain sentence, and an agent does the whole job.",
  "02": "This is agent-skills: skills that let an agent do a whole job from one prompt.",
  "04": "So far the repository holds one skill, explainer-film, in a folder of its own under skills.",
  "05": "Inside, SKILL.md says what it does, when to use it, and the steps. Beside it sits whatever it needs.",
  "06": "Linked into Claude Code, a skill puts only its description in front of the agent, until a request calls for the rest.",
  "08": "Asked for a film, the agent works through ten steps. It reads the product, then writes the brief, facts and storyboard.",
  "09": "Then it voices the script, engraves the plates, builds each scene, and scores a music bed that swells on the turns.",
  "10": "Every line must trace to the facts, and each take is transcribed back: an agent cannot listen, but it can read.",
  "11": "A gate checks layout, motion and contrast. Then the render: the film, a web copy, captions and a poster.",
  "12": "The forty-two films on qtube came from a working copy of this skill. So did this one.",
  "13": "One folder teaches it. One prompt starts it. agent-skills: a whole job, from one prompt.",
};
