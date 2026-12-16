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

// Each chunk ends at `to`; the last one (to: null) ends at the film's end. Four of the stretches are
// as long as their section, so the score is heard there as it was played: frame 11 (pulse-2), frame 12
// (shelter), the first half of the night (night) and the way back to the day (predawn).
export const CHUNKS = [
  { to: ["03", "start", -PRE_CARD], label: "Open: one browser, hundreds of projects that keep changing", from: "open" },
  { to: ["04", "voStart", 0], label: "Turn into I (swell)", from: "rise" },
  { to: ["07", "start", -PRE_CARD], label: "I, the file: one line, and the robot that changes it", from: "pluck" },
  { to: ["08", "voStart", 0], label: "Turn into II (a lighter swell)", from: "lift" },
  { to: ["11", "start", 0], label: "II, the shelf: eighty thousand files, and a name for each", from: "pulse" },
  { to: ["12", "start", 0], label: "II: three askers, one question", from: "pulse-2" },
  { to: ["13", "start", 0], label: "II: the map goes quiet, and a hundred and six light up", from: "shelter" },
  { to: ["14", "start", -PRE_CARD], label: "II: in after thirty-four minutes", from: "pluck" },
  { to: ["15", "voStart", 0], label: "Turn into III (swell into the night)", from: "dusk" },
  { to: ["17", "start", -11.4], label: "III: a new compiler burns the whole map", from: "night" },
  { to: ["17", "start", 0], label: "Build to the close: what anyone can copy, and an empty shelf", from: "predawn" },
  { to: null, label: "Close: one file, and nothing twice", from: ["dawn", "resolve"] },
];

// Gain trims on the fitted bed (dB, smoothstep ramps), pinned like the chunks. The library's
// section gains already level the score; trim only what a film needs.
export const TRIMS = [];

// Optional: one beat where the bed closes in around the line (a low pass sweeping down to hz
// and a small dip), then opens again. Here it goes quiet with the map, from "Out of eighty
// thousand" until the hundred and six light up.
export const CLOSE_IN = { from: ["12", "start", 4.1], to: ["12", "start", 5.95], hz: 900, db: -3, ramp: 0.5 };
