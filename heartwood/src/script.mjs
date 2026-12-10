// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). speed is Kokoro's
// multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word;
// only the text sent to the voice changes. Each spelling is proved by transcribing it back
// (node scripts/stt-check.mjs).
export const SAY = [];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["", "point"], // "5.9" is said "five point nine"; the check reads the written number as "five nine"
  ["colour", "color"], // spelling only
  ["chords", "cords"], // the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This old tree is 5.9 million soft blobs of colour. And it has a heartbeat.",
  "02": "This is Heartwood. Play it music, and it pulses. Tap it, and it sings back. Or write it a song of your own.",
  "04": "Each blob is a Gaussian splat: a soft, see-through smudge with a position, a size, a tilt and a colour. Millions of them, blended, make the tree.",
  "05": "On every heartbeat, a ring of light runs out from the trunk. A strong one on the lub, and a softer one on the dub.",
  "06": "Every beat is timed on the audio clock. As you hear it, a ring sets off, and a shader lifts, swells and lights every splat it passes.",
  "07": "Tap the tree, and a ripple spreads from that very spot, with a note. The higher you tap, the higher it sings.",
  "09": "In the studio, you write the song: six parts, sixteen steps, and every square is in key. Share it as a link.",
  "10": "Each part lights the tree its own way. The heart sends rings, the chords swell, and the melody is drawn on a sheet through the trunk, higher notes higher up.",
  "11": "Heartwood. An old tree with a heartbeat, waiting for your song. Open it, and play it something.",
};
