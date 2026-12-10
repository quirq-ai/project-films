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
  ["256", "two hundred and fifty-six"], // said as digits, the six came back missing
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["3D", "3 d"], // "three D", as it is said
  ["256", "2 hundred and 56"], // the transcript reads "two hundred and fifty six"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Where does a B go on a violin? This one: first finger, on the A string.",
  "02": "This is Rosin: learn the violin one note at a time, on a real instrument scanned in 3D.",
  "04": "Just over two million splats arrive packed: every 256 share a box, and the graphics card decodes each as it draws.",
  "05": "Touch B on the chart: the A string lights, and a first finger lands eleven percent of the way to the bridge.",
  "06": "Each half step takes about six percent off what is left of the string: seven in first position, three more in third.",
  "07": "Switch from notes to fingers, and every stop shows which finger plays it.",
  "09": "Bow, and the note holds while you press. Pluck, and it rings, then fades on its own.",
  "10": "No recordings: two sawtooth waves, through filters the code calls the body. Bowing adds vibrato and a breath of noise.",
  "11": "Press Auto for Vivaldi's Four Seasons, with the orchestra, and watch every string and finger light up.",
  "12": "Each solo note gets its string and finger before playback, and four orchestra parts sit left to right around it.",
  "13": "Or bring your own MIDI file: Rosin keeps the melody and moves it into the violin's range.",
  "14": "Now you know where the B goes, and every other note too. Rosin: learn the violin, one note at a time.",
};
