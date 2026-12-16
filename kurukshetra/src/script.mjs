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
  ["Detour", "Dee-tour"], ["Dijkstra", "Dike-stra"], ["machans", "machaans"], ["Gandiva", "Gandeeva"],
  ["twelve close", "twelve cloze"], // 12: the verb, "to close in"; left alone, it was said as in "near"
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  ["220", "2 hundred 20"], ["1,600", "1 thousand 6 hundred"], ["metres", "meters"], ["neighbours", "neighbors"],
  ["routes", "routs"], ["Kaurava", "korava"], ["Kurukshetra", "curekshetra"], ["Kurukshetra", "kurikshetra"],
  ["Shikhandi", "shikundi"], ["shataghni", "shadagny"], ["shataghni", "shadagne"], ["Agneyastra", "agni astra"],
  ["220 Kaurava", "2 hundred 20 korava"], ["Dijkstra", "dykstraw"], ["machans", "matchons"], ["hurls", "hurl"],
  // "C++" is said "C plus plus"; the check's normaliser keeps only the "c" of the written word
  ["", "plus plus"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "On the tenth day of the war, 220 Kaurava soldiers march on the Pandava camp.",
  "02": "This is Kurukshetra: a story-driven tower defense across seven days of the Mahabharata war.",
  "04": "Before each battle, Sanjaya tells the day to the blind king: today, Bhishma lays down his bow before Shikhandi.",
  "05": "Seven of the eighteen days are played, in two waves each, and each day has its own turn.",
  "06": "You build defenses in the passes: archer machans, the shataghni that hurls spiked logs, and the serpent pillar.",
  "07": "Astras fall where you point: Agneyastra, Agni's fire, comes down as a pillar of light, then a blast.",
  "08": "Or press Enter and fight over the shoulder: Krishna takes the reins, and Arjuna draws Gandiva.",
  "10": "Each soldier is an agent in a C++ crowd: the valley becomes a navmesh, and Detour steers up to 1,600 at once.",
  "11": "One Dijkstra search out from the camp routes them all, and no tower may cut the camp off.",
  "12": "Near a hero the army fights back: up to twelve close in with spears, and seven archers halt at thirty metres.",
  "13": "The shataghni hurls its logs at whoever has the most neighbours, and Krishna's discus seeks the thickest crowd.",
  "14": "Each of those 220 soldiers was steered by the crowd. Kurukshetra: build, call down the astras, and fight as a hero.",
};
