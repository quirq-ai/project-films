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
//
// quirq orbit: the open under the live orbit; a light plucked swell into chapter I (the
// globes: drag, open, play) and pizzicato under it; dusk into chapter II (plain files, the
// night plates) and the low night body under the three plates; predawn builds through the
// end of the list toward the close, and dawn resolves under the name, the address and the
// credit.
//
// A pin is [frame id, event, offset seconds]. Events: "start" / "end" of a frame, "voStart" /
// "voEnd" of its line, "zero" (film start), "end" (film end). Every chunk must last at least
// 2 seconds. Run `bed.mjs plan` after timing changes to check how each chunk fits.

export const LIBRARY = "innernet";

export const PRE_CARD = 1.2; // a turn's swell starts this long before its card

// Each chunk ends at `to`; the last one (to: null) ends at the film's end.
export const CHUNKS = [
  { to: ["02", "start", -PRE_CARD], label: "Open: the orbit", from: "open" },
  { to: ["03", "voStart", 0], label: "Turn into I (swell)", from: "lift" },
  { to: ["07", "start", -PRE_CARD], label: "I: the globes", from: "pluck" },
  { to: ["08", "voStart", 0], label: "Turn into II (swell)", from: "dusk" },
  { to: ["10", "voEnd", -2.5], label: "II: plain files", from: "night" },
  { to: ["11", "voStart", 0], label: "Build to the close", from: "predawn" },
  { to: null, label: "Close: resolve", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// Optional: one beat where the bed closes in around the line. null for none.
export const CLOSE_IN = null;
