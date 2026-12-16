// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Respellings are voice specific: Innernet's
// ElevenLabs narrator needed
//   ["Innerpedia", "Innerr-pedia"], ["Innernet", "Inner-net"], ["README", "read me"]
// and plain "Innernet" from Kokoro's bf_lily came back from the transcriber as "In and it".
export const SAY = [
  ["box use", "box uze"], // 13: the verb, with a z; left alone, it was said like the noun ("a use")
  // 15: "live" as in "alive". Before "in" the voice said it as in "to live"; the hyphen stops that,
  // and the hearing check still finds the word "live" and its time.
  ["live in the", "live- in the"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["720", "seven hundred twenty"],
  ["600", "six hundred"],
  ["Nicolson", "Nicholson"],
  ["Schrodinger", "Schrödinger"],
  ["nanometre", "nanometer"],
  ["ninety thousand", "90,000"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "One electron, fired at two slits. Its wave goes through both, yet it lands as one dot.",
  "02": "This is Quantum Lab: seven hands-on experiments, with the Schrodinger equation solved live as you drag, fire and measure.",
  "04": "Turn on a steady beam, and the dots pile up into stripes, just where the wave predicts.",
  "05": "Mark which slit each electron takes, and the stripes vanish: the two paths no longer interfere.",
  "06": "Fire an electron at a wall too high to climb. A classical ball bounces, but about a fifth of the wave gets through.",
  "07": "Trap it in a two nanometre box and only certain energies fit. Blend two levels, and the electron sloshes.",
  "08": "Squeeze a wave and its speed spreads. Spin answers only up or down. Entangled particles beat Bell's limit of two.",
  "09": "Hydrogen's cloud is ninety thousand detections. Excite it, and it falls back with a flash of red light.",
  "11": "The double slit runs on the graphics card: a 720 by 600 grid, thirty leapfrog steps a frame.",
  "12": "Each cell holds two waves. Watched, each slit drives its own, so the screen adds odds, not waves.",
  "13": "Tunneling and the box use Crank-Nicolson: one tridiagonal solve per step, so a stationary state stays still.",
  "14": "And every dot is a fair draw: sum the probabilities, pick a random number, and find where it lands.",
  "15": "Quantum Lab: seven hands-on quantum experiments, solved live in the browser.",
};
