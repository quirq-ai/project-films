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
  { to: ["03", "start", -PRE_CARD], label: "Open: the hook and the name", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["08", "start", -PRE_CARD], label: "I: where notes live", from: "pluck" },
  { to: ["09", "voStart", 0], label: "Turn into II (dusk)", from: "dusk" },
  { to: ["14", "start", 0], label: "II: how it sounds (night)", from: "night" },
  { to: null, label: "Close: dawn, resolve", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks ("end" here is
// the film's end, so a frame's end is pinned to the next frame's start). The bed steps back
// wherever the app's own violin plays (the scenes' rosin-* cues): a little under the single
// notes (01, 05, 07, 09), and nearly out under Vivaldi (11 and 12), which is in E major against
// the score's D major. The made-up MIDI tune at the end of 13 is in D major, so the bed only
// dips under it.
export const TRIMS = [
  { from: ["01", "start", 0.2], to: ["02", "start", 0.6], db: -6, rampIn: 0.3, rampOut: 1.2 },
  { from: ["05", "start", 0.2], to: ["06", "start", 0.2], db: -6, rampIn: 0.4, rampOut: 1.0 },
  { from: ["07", "start", 0.0], to: ["08", "start", 0.0], db: -6, rampIn: 0.6, rampOut: 0.8 },
  { from: ["09", "start", 0.1], to: ["10", "start", 0.3], db: -8, rampIn: 0.4, rampOut: 1.0 },
  { from: ["11", "start", 0.0], to: ["13", "start", 0.2], db: -20, rampIn: 0.8, rampOut: 1.4 },
  { from: ["13", "start", 5.6], to: ["14", "start", 0.4], db: -6, rampIn: 0.4, rampOut: 1.0 },
];

// Optional: one beat where the bed closes in around the line (a low pass sweeping down to hz
// and a small dip), then opens again. Innernet used it for its privacy beat, over "shelter".
// null for none.
export const CLOSE_IN = null; // e.g. { from: ["07", "start", 0], to: ["08", "start", 0], hz: 2200, db: -2, ramp: 1.4 }
