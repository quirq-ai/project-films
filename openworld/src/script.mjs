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
export const SAY = [["SHA-256", "shah two five six"], ["navmesh", "nav mesh"], ["SHA-256", "Shaw two five six"], ["1,200", "one thousand two hundred"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["kilometres a side", "kilometers aside"], ["metres", "meters"], ["navmesh", "nav mesh"], ["SHA-256", "Shaw two five six"], ["1,200", "one thousand two hundred"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A column of light stands on the highest summit, one of twelve beacons hidden across this island.",
  "02": "This is Open World, an island to explore on foot or in a four-by-four truck, made with Godot.",
  "04": "One seed grows it all: rolling hills, ridged mountains and a ragged coast, on a map two kilometres a side.",
  "05": "Three beacons crown the highest summits. Nine more stand on gentle ground, over two hundred and sixty metres apart.",
  "06": "Sand rims the shore, grass the flats, bare rock the cliffs, and over eight and a half thousand trees climb the hills.",
  "08": "A whole day turns in twenty-four minutes. After dusk a dim moon rises, and crickets sing inland.",
  "09": "In Jolt physics the truck weighs 1,200 kilograms. All four wheels drive, and its steering limit shrinks with speed.",
  "10": "Six villagers keep the camp: two sit by the fire, and four wander a navmesh baked around it.",
  "11": "Setup is one PowerShell command. It pins every download, checks the SHA-256 of each, and refuses to install on a mismatch.",
  "12": "Find all twelve, and five fireworks go up. Open World: an island to explore, on foot or by truck.",
};
