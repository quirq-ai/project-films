// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs), the same in every
// film of the series.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Prove each spelling by transcribing it back
// (node scripts/stt-check.mjs).
export const SAY = [
  ["torii", "torry-ee"], // the voice's own guess ends in "eye"; dictionaries say TOR-ee-ee
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. Listen to the line once before you add a pair.
export const ACCEPT = [
  ["OpenStreetMap", "open street map"], // the same name, written as three words
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// 03, 06 and 09 are the silent chapter cards.
export const LINES = {
  // the open
  "01": "Two shrine gates stand by the same shore in Japan: one on a road, and a famous one out in the sea. We found both on OpenStreetMap, the map that anyone can edit. The first is drawn as a gate, but the famous one as just another building. How does a page like this know what to draw?",
  "02": "The map has never seen either gate. It has a list of records. Each one gives a place, and a label for the kind of thing that's there: tree, bench, lamp. Nothing in the list says how to draw them.",
  // I, The table
  "04": "So the map brings the drawings itself. It keeps a table with two columns: a label on the left, and how to draw it on the right. Bench has a row, so the map can draw any bench in the world, even one that was added a minute ago.",
  "05": "The gate on the road was less lucky. Its label says \"ceremonial gate\", and for a whole year, that label had no row. There was one for a gate in a fence, but the map doesn't guess. It skipped this gate, and went on with the list.",
  // II, Who may write
  "07": "Anyone may write in the list. So why can't a record bring a drawing of its own? Because one bad drawing could ruin the map for everyone. So the table is kept apart, and only a few people may add a row.",
  "08": "After a year, they added one for the ceremonial gate, with a drawing made of five strokes. More than thirteen thousand gates had been waiting for it, and not one record had to change.",
  // III, The famous one
  "10": "But the new row did nothing for the famous gate. It had worn that label too, for two days. Then someone noted what kind of building it is: religious. And saving that took the gate label off.",
  "11": "Its record still has the word torii, Japanese for such a gate, fifteen times. It even links to a photograph. But the map doesn't add that up. It looks for a label it knows, and the one it finds is building.",
  "12": "And when it finds none, it doesn't say so. The list has thirty-six lanterns on that same shore. Their labels have no row, so the map looks as if there were none.",
  "13": "For a lantern, that's fine. But many shop pages work this way too, and there the missing piece could be the price. So a record that matters needs a mark of its own: don't skip me.",
  // the close
  "14": "So how does a page know what to draw? It never saw two gates. It looked up two labels, and one of them said building. On our own copy of the map, we put the gate label back, and this time it drew a gate. Anyone may write a label. But the page only draws what its table has.",
};
