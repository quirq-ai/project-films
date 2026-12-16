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
  // 02 and 13: "live" as in "alive". Before "in" the voice said it as in "to live"; the hyphen stops
  // that, and the hearing check still finds the word "live" and its time.
  ["live in your", "live- in your"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["152", "1 hundred 52"], ["centre", "center"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A steady stream meets a cylinder, and its wake swings from side to side, shedding swirls.",
  "02": "This is Flow Lab: the Navier-Stokes equations, solved live in your browser, to watch, stir and tune.",
  "04": "Pick an experiment: around a cylinder, through an opening, a vortex pair, or a closed box to stir.",
  "05": "Drag through the fluid, and your stroke pushes it along, leaving dye that curls into eddies.",
  "06": "More viscosity, a lower Reynolds number, and the wake lies still. More inlet speed, and it swings twice as fast.",
  "07": "Switch to velocity, pressure or vorticity, the local spin, and drop a probe to read any point.",
  "09": "Underneath is a grid of 152 by 80 cells: pressure at each centre, velocity on each face.",
  "10": "Each step carries the velocity along the flow, lets viscosity smooth it, then corrects it so every cell keeps its volume.",
  "11": "Pressure makes that correction: forty-five sweeps a step, each nudging every cell toward equal inflow and outflow.",
  "12": "Fluid enters at a fixed speed, leaves freely, and slides along the walls: a learning model, not an engineering tool.",
  "13": "Flow Lab: watch the wake swing, stir it yourself, and tune the flow, live in your browser.",
};
