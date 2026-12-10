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
  // the app writes CO₂ and O₂ with a subscript two; the voice is given letters and a number
  ["CO₂", "C O two"],
  ["O₂", "O two"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // the voice says "C O two" and "O two"; the transcriber writes them either way
  ["CO₂", "CO two"],
  ["O₂", "O two"],
  // the same word, spelled the American way by the transcriber
  ["tonnes", "tons"],
];

/** The text the voice is given for a line. "CO₂" ends in a subscript, which \b cannot see, so
 * this replaces plain substrings (CO₂ before O₂). */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.split(w).join(s), text);

export const LINES = {
  "01": "Where does a tree's weight come from? Half its dry weight is carbon, pulled from the air.",
  "02": "How a Tree Eats Air follows that carbon through a leaf and into wood.",
  "04": "Light splits water and releases O₂, and the Calvin cycle fixes CO₂ into sugar.",
  "05": "Its pace is a light curve that levels off, scaled by CO₂, temperature and water.",
  "06": "Dim the sun to a fifth: a fifth slower. Dry soil nearly stops it, heat halves it, more CO₂ adds a third.",
  "07": "The books: twelve grams of carbon fixed means forty-four of CO₂ in, thirty-two of O₂ out.",
  "09": "At night nothing is fixed, but the tree still breathes, burning sugar into CO₂.",
  "10": "Sugar is banked as starch. Breathing and new leaves come first; the surplus becomes wood and roots.",
  "11": "Pick deciduous, evergreen or redwood. The redwood starts slow, but can carry twenty times the leaves.",
  "12": "Watching, a step is half an hour. A thousand-year jump takes 1.2 million steps.",
  "13": "A thousand years on, the redwood weighs about four hundred tonnes. It drew in over six thousand tonnes of CO₂.",
  "14": "How a Tree Eats Air: watch a tree build itself from air, water and light.",
};
