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
// Open over the five histories and the promise; a rise into I (the broker and the watcher
// on the pulse), the local-first beat in shelter with the bed closing in; a lift into II
// (the map and the screens on pluck); dusk into III (the meter and the begin, night); the
// close on dawn and resolve.
export const CHUNKS = [
  { to: ["03", "start", -PRE_CARD], label: "Open: five histories, one space", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["06", "start", 0], label: "I: the broker, the watcher", from: "pulse" },
  { to: ["07", "start", -PRE_CARD], label: "I: local first", from: "shelter" },
  { to: ["08", "voStart", 0], label: "Turn into II (swell)", from: "lift" },
  { to: ["12", "start", -PRE_CARD], label: "II: the map, todos, drawer, timeline", from: "pluck" },
  { to: ["13", "voStart", 0], label: "Turn into III (dusk)", from: "dusk" },
  { to: ["15", "start", 0], label: "III: the meter, begin", from: "night" },
  { to: null, label: "Close: resolve", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// The bed closes in around the local-first line (nothing leaves this machine), then opens
// again into the card.
export const CLOSE_IN = { from: ["06", "start", 0], to: ["07", "start", 0], hz: 2200, db: -2, ramp: 1.4 };
