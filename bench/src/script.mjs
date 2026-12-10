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
  ["quirq", "kwirk"],
  ["vLLM", "V-L-L-M"],
  ["MMLU-Pro", "M M L U Pro"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["quirq bench", "quirkbench"],
  ["MMLU", "M M L U"],
  ["ninth", "9th"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Nine open models. One graphics card. Which of them serves people best?",
  "02": "This is quirq bench: every model tested the same way, on the same machine, and ranked for your job.",
  "04": "Each model is served by vLLM on that one card, while a benchmark client times every request.",
  "05": "Three tests: up to two thousand and forty-eight users at once, prompts up to a million tokens, and long documents.",
  "06": "As the crowd grows, each person's answer slows, while the server's total output climbs.",
  "07": "Knowledge too: the same two thousand MMLU-Pro questions for every model, and every answer kept.",
  "09": "Each metric is measured against the best run, which gets a hundred. So a better run lowers everyone else.",
  "10": "Nine metrics feed five scores: responsiveness, capacity, long documents, long context, and quality.",
  "11": "Pick a use case, like voice and live chat, and its weights and targets rescore the whole board.",
  "13": "Coding gets its own test: fifty real GitHub issues, each tackled alone in a terminal, with no network.",
  "14": "The best so far fixes thirty-five of fifty. For now, coding stays out of the overall score.",
  "15": "Every run is kept in the repo, never overwritten. The newest, from the ninth of December, made it eleven.",
  "16": "One graphics card, every run on the record. Pick your job, and see which model serves it best.",
};
