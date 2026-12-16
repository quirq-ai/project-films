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
  { to: ["02", "start", 0], label: "Open: a small remark, and where a child is", from: "open" },
  { to: ["03", "start", -PRE_CARD], label: "Somebody new would know", from: "pulse" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["06", "start", 0], label: "I: caught at home, in your own words", from: "pluck" },
  { to: ["07", "start", 0], label: "I: the lock, and what it does not cover", from: "shelter" },
  { to: ["08", "start", -PRE_CARD], label: "I: what it is about, as numbers", from: "pulse-2" },
  { to: ["09", "voStart", 0], label: "Turn into II (swell into the night)", from: "dusk" },
  { to: ["12", "start", -PRE_CARD], label: "II, the night: sorted, summed up, let go", from: "night" },
  { to: ["13", "voStart", 0], label: "Turn into III (a lighter swell)", from: "lift" },
  { to: ["14", "start", 0], label: "III: found without one shared word", from: "pulse-2" },
  { to: ["15", "start", 0], label: "III: then life changes", from: "pluck" },
  { to: ["16", "start", 0], label: "III: the old sentence comes first", from: "shelter" },
  { to: ["17", "voStart", 7.7], label: "III: corrected, and what still leaves", from: "pulse" },
  { to: ["18", "start", 0], label: "Build to the close: the note at night, and the switch", from: "predawn" },
  { to: null, label: "Close: remember you, tell nobody new", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// Optional: one beat where the bed closes in around the line (a low pass sweeping down to hz
// and a small dip), then opens again. Innernet used it for its privacy beat, over "shelter".
// Here it closes with the lock and opens again on "stay open".
export const CLOSE_IN = { from: ["06", "voStart", 1.9], to: ["06", "voEnd", -3.6], hz: 2000, db: -2, ramp: 1.0 };
