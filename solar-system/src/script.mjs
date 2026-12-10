// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [["1.45", "one point four five"], ["2027", "twenty twenty-seven"], ["2031", "twenty thirty-one"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote].
// Each pair below was checked against the transcript of its take: "three D", "two thousand",
// "they're" (a homophone), "one point four five", "twenty twenty seven", "twenty thirty one".
export const ACCEPT = [["3D", "3 d"], ["2000", "2 thousand"], ["their", "they're"], ["45", "point 4 5"], ["2027", "20 27"], ["2031", "20 31"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Mercury rounds the Sun in eighty-eight days. Saturn needs over twenty-nine years.",
  "02": "This is Solar System: a 3D model on a real ephemeris, with an eclipse predictor built in.",
  "04": "The clock starts today, and the slider runs time from minutes to almost a year a second.",
  "05": "Each planet keeps two numbers from noon, January first, 2000: where it stood, and how far it moves a day.",
  "06": "The Sun and Moon get more care: their largest periodic terms, because an eclipse needs both.",
  "08": "The Moon's orbit tilts about five degrees, so most new moons pass above or below the Sun. Only near a node does the shadow land.",
  "09": "So the predictor steps from new moon to new moon, until one falls within 1.45 degrees of the Sun's path.",
  "10": "From today, it passes over January and stops at February sixth, 2027: a central eclipse.",
  "11": "Jump there, and the Moon's shadow falls on the Earth.",
  "12": "Ask again, and again: its next twelve eclipses, through 2031, match the NASA catalog day for day.",
  "13": "Solar System: the sky on a clock, and the next eclipse one click away.",
};
