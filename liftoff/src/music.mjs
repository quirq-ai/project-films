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
// Liftoff: a calm open over the three commands; a lighter plucked swell into the hands-on
// chapter (paste, deploy, history, terminal), which runs on the plucked body; dusk into the
// night chapter (the vault, the four steps, the proof); a build through the proof; dawn and
// the final chord at the close.
export const CHUNKS = [
  { to: ["03", "start", -PRE_CARD], label: "Open: three commands, and the name", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (lighter swell)", from: "lift" },
  { to: ["08", "start", -PRE_CARD], label: "I: one click (hands on)", from: "pluck" },
  { to: ["09", "voStart", 0], label: "Turn into II (dusk)", from: "dusk" },
  { to: ["11", "start", 0], label: "II: under the hood (night)", from: "night" },
  { to: ["12", "start", -0.6], label: "Build through the proof to the close", from: "predawn" },
  { to: null, label: "Close: dawn, resolve", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// The vault beat (09): the bed closes in around the sealed password, then opens again as the
// four steps begin.
export const CLOSE_IN = { from: ["09", "start", 0], to: ["10", "start", 0], hz: 2200, db: -2, ramp: 1.4 };
