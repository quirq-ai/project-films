// The music plan: which part of the score plays under each stretch of the film, pinned to the
// film's turns. assets/audio/music/bed.mjs reads it (plan / build / sections).
//
// The score is a library in assets/audio/music/library/: the Innernet field guide score, cut
// into named sections (`node assets/audio/music/bed.mjs sections` lists them). A pin is
// [frame id, event, offset seconds]. Run `bed.mjs plan` after timing changes to check how each
// chunk fits.
//
// The film's turns: the open on the airport, a chapter of guessing, a lighter one with wheels and
// a ruler, the snow at night, and the day again when the pilot reads the number back.

export const LIBRARY = "innernet";

export const PRE_CARD = 1.2; // a turn's swell starts this long before its card

// Each chunk ends at `to`; the last one (to: null) ends at the film's end.
export const CHUNKS = [
  { to: ["03", "start", -PRE_CARD], label: "The board says FALSE", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["08", "start", -PRE_CARD], label: "I, the guess", from: "pulse" },
  { to: ["09", "voStart", 0], label: "Turn into II (swell)", from: "lift" },
  { to: ["12", "start", -PRE_CARD], label: "II, seventeen digits", from: "pluck" },
  { to: ["13", "voStart", 0], label: "Turn into III (swell into the night)", from: "dusk" },
  { to: ["16", "start", 0], label: "III, the snow and the last heading", from: "night" },
  { to: ["18", "start", 0], label: "The reader who misheard is you", from: "shelter" },
  { to: ["19", "start", 0], label: "Day again: read back", from: "predawn" },
  { to: null, label: "Close: ask the parser", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks.
export const TRIMS = [];

// Optional: one beat where the bed closes in around the line. None here.
export const CLOSE_IN = null;
