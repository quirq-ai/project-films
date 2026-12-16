// The music plan: which part of the score plays under each stretch of the film, pinned to the
// film's turns. assets/audio/music/bed.mjs reads it (plan / build / sections).
//
// The score is a library in assets/audio/music/library/: the Innernet field guide score, cut
// into named sections (`node assets/audio/music/bed.mjs sections` lists them):
//   open      the dawn open, felt piano and pads          (loops)
//   rise      a swell into a chapter card                 (ends on its arrival)
//   pulse     a chapter body, gentle forward pulse        (loops)
//   shelter   an intimate beat, piano and a low pad       (loops)
//   pulse-2   the pulse returns after the intimate beat   (loops)
//   lift      a lighter swell, plucked strings            (ends on its arrival)
//   pluck     a lighter chapter, pizzicato and airy pads  (loops)
//   dusk      a swell sinking into the night chapter      (ends on its arrival)
//   night     a reflective chapter, low cello and pads    (loops)
//   predawn   a build toward the close                    (ends on its arrival)
//   dawn      the close: the opening theme returns        (ends on its arrival)
//   resolve   the final D major chord ringing out         (ends on its arrival)
// `from` is one section or a run of them in score order (["dawn", "resolve"]). A section is
// stretched (pitch kept) to fit its chunk when it is close, cropped when it is too long, and
// looped when it is too short and loops. Each turn into a chapter wants its own swell chunk
// (rise, lift or dusk) that rises through the silent card and settles as the voice comes in.
//
// A pin is [frame id, event, offset seconds]. Events: "start" / "end" of a frame, "voStart" /
// "voEnd" of its line, "zero" (film start), "end" (film end). Every chunk must last at least
// 2 seconds. Run `bed.mjs plan` after timing changes to check how each chunk fits.
// references/examples/innernet/music-plan.mjs is the plan that composed the score.

export const LIBRARY = "innernet";

export const PRE_CARD = 1.2; // a turn's swell starts this long before its card

// Each chunk ends at `to`; the last one (to: null) ends at the film's end.
export const CHUNKS = [
  { to: ["03", "start", -PRE_CARD], label: "Open: one film in two sizes, and the folder it lies in", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["06", "start", 0], label: "I: two cats, and what your eye forgives", from: "pulse" },
  { to: ["08", "start", 0], label: "I: the words, garbled, then every letter back", from: "shelter" },
  { to: ["11", "start", -PRE_CARD], label: "I: zip meets the film, near copies, three guesses", from: "pulse-2" },
  { to: ["12", "voStart", 0], label: "Turn into II (a lighter swell)", from: "lift" },
  { to: ["15", "start", -PRE_CARD], label: "II: it has to open, the middle, one line of the log", from: "pluck" },
  { to: ["16", "voStart", 0], label: "Turn into III (swell into the night)", from: "dusk" },
  { to: ["17", "voEnd", -4.9], label: "III: the finished folder, and the film once more", from: "night" },
  { to: ["18", "start", 0], label: "Build to the close: leave it alone, keep a master", from: "predawn" },
  { to: null, label: "Close: none, until you know", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// Optional: one beat where the bed closes in around the line (a low pass sweeping down to hz
// and a small dip), then opens again. Innernet used it for its privacy beat, over "shelter".
// null for none.
// Here the music loses its small sounds while the words are given the photo's compression, and gets
// them back on "what the words want is every letter back".
export const CLOSE_IN = { from: ["06", "voStart", 0], to: ["07", "voStart", 0], hz: 1500, db: -1.5, ramp: 1.2 };
