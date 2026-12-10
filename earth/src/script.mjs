// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). speed is Kokoro's
// multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, numbers). The captions
// keep the written word; only the text sent to the voice changes. Each spelling is proved by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [
  ["XO", "Ex Oh"],
  ["Esri's", "Ezree's"],
  ["Kyoto", "Kyohtoh"],
  ["GeoJSON", "Geo Jason"],
  ["2.4", "two point four"],
  ["11,463.6", "eleven thousand, four hundred and sixty-three point six"],
  ["6,371", "six thousand, three hundred and seventy-one"],
  ["103", "a hundred and three"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
// Each pair below was read against the transcript of its take: Esri said "EZ-ree", X O said
// as letters, "two point four" (the check writes number words as digits), Reykjavík said
// "RAKE-yah-vick", the transcriber's American "kilometers", and "Cities by the water run",
// where the transcriber made the verb agree with "Cities".
export const ACCEPT = [
  ["Esri's", "ezri's"],
  ["XO", "x o"],
  ["", "point"],
  ["runs", "run"],
  ["Reykjavík", "rakejevik"],
  ["kilometres", "kilometers"],
  ["103", "1 hundred and 3"],
  ["6,371 kilometres", "6 thousand 3 hundred and 71 kilometers"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This is XO Earth: the whole planet as a 3D globe, in your browser. Spin it, search it, fly anywhere.",
  "03": "One switch trades Esri's satellite imagery for its street map, here over Kyoto.",
  "04": "It comes with twenty curated places on six continents: five cities, seven of culture, and eight of nature.",
  "05": "Pick one, and the camera flies there in 2.4 seconds, straight down onto Santorini.",
  "06": "Four guided journeys link them. Cities by the water runs six stops, New York to Venice.",
  "08": "Click the globe to measure. Reykjavík to Cape Town: 11,463.6 kilometres.",
  "09": "It follows the Earth's curve: an arc of 103 degrees, on a mean radius of 6,371 kilometres.",
  "10": "Bookmark a place, and it joins your saved list. Add it to a project, like Places to go.",
  "11": "It all stays in this browser, under one storage key, with no account. A GeoJSON export takes it with you.",
  "12": "That's XO Earth: a real place, a new perspective.",
};
