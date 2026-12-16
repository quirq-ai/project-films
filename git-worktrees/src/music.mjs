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
  { to: ["03", "start", -PRE_CARD], label: "Open: five jobs, five agents, one project", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["06", "start", 0], label: "I: five commits on one branch, and the tally", from: "pulse" },
  { to: ["08", "start", -PRE_CARD], label: "I: what they share, and why care isn't enough", from: "pulse-2" },
  { to: ["09", "voStart", 0], label: "Turn into II (a lighter swell)", from: "lift" },
  { to: ["12", "start", -PRE_CARD], label: "II: a desk for each, around one history", from: "pluck" },
  { to: ["13", "voStart", 0], label: "Turn into III (swell into the night)", from: "dusk" },
  { to: ["15", "start", 0], label: "III: the guarded branch, and the pile", from: "night" },
  { to: ["15", "voStart", 17.7], label: "III: joined, until the coffee ships for free", from: "shelter" },
  { to: ["16", "start", 0], label: "Build to the close: only the tests noticed", from: "predawn" },
  { to: null, label: "Close: one history, and a desk for each", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs. Here: the two quiet
// seconds, after "empty" and after "for free".
export const TRIMS = [
  { from: ["04", "voEnd", -0.3], to: ["05", "start", 0.3], db: -9, rampIn: 0.5, rampOut: 0.6 },
  { from: ["15", "voStart", 17.35], to: ["15", "voStart", 18.8], db: -18, rampIn: 0.35, rampOut: 0.35 },
];

// Optional: one beat where the bed closes in around the line (a low pass sweeping down to hz
// and a small dip), then opens again. Innernet used it for its privacy beat, over "shelter".
// null for none.
export const CLOSE_IN = null;
