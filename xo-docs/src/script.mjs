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
  ["llms-full.txt", "L-L-M-S full dot text"],
  ["XO", "X O"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // numbers over ninety-nine come back from the transcriber as words
  ["184", "one hundred and eighty-four"],
  ["220", "two hundred twenty"],
  ["136", "one hundred thirty six"],
  // one word on screen, two as heard: the same sound
  ["Launchpad", "launch pad"],
  // the transcriber spells the name as two words; said right
  ["ChatGPT", "chat GPT"],
  // the file's extension, said as "dot text"
  ["txt", "dot text"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "184 pages and four tabs on one subject: running AI coding agents, on your own machine or through XO Cloud.",
  "02": "This is XO Space Docs, laid out for the people who run agents, and readable by the agents themselves.",
  "04": "Three folders of pages make the four tabs: the guides fill two, Guides and Launchpad, and the Space API and research get one each.",
  "05": "The guides start with ten ways in: run it locally or in the cloud, pick an agent, or fix a problem.",
  "06": "Across the site, 41 pages are written as numbered steps, 220 in all, and more than half of those steps carry a screenshot.",
  "08": "A guide page has two buttons: copy it as markdown, or open it straight in Claude, ChatGPT or Cursor.",
  "09": "Each guide also answers as plain markdown, and llms-full.txt hands an agent all 136 of them in one file.",
  "10": "One folder of guides makes all of this: the pages, the search box, the markdown, and what Ask AI looks up.",
  "11": "XO Space Docs: the home for your AI agent team, for the people who run it and the agents who read it.",
};
