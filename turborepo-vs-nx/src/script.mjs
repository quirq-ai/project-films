// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["Turborepo", "Turbo repo"], // as one word it comes out as "tur-BOR-po"
  ["part uses", "part uzes"], // the verb, with a z: the voice reads these four as the noun
  ["price, uses", "price, uzes"],
  ["nothing uses", "nothing uzes"],
  ["really uses", "really uzes"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Turborepo", "turbo repo"], // said as two words, on purpose
  ["Turborepo's", "turbo repo's"],
  ["a", "one"], // "a hundred and twenty", written as "one hundred and twenty"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // The open
  "01": "Two tools, Turborepo and Nx, make the same promise: change one file, and only what it touches is built again. Which one do you need?",
  "02": "Take an online shop, made of twelve parts. Each has to be built: turned from code people write into code that runs. And most are made from others: the cart needs the price, and the price needs the tax.",
  "03": "Now the tax goes up, from twenty percent to twenty-one. One number, in one part. But a lamp that cost a hundred and twenty must now cost a hundred and twenty-one.",
  // I. Only what it touches
  "05": "Both tools start the same way: they build all twelve, and keep a copy of each. So if nothing changes, nothing is built again. The copies come from memory.",
  "06": "But the tax has changed. That reaches the price, the cart, the receipt: six parts in all. The other six never needed it, so their copies are still good.",
  "07": "And both get it right: six built, six from memory, and the lamp costs a hundred and twenty-one. Turborepo is a second or two quicker. But that isn't the difference to choose by.",
  // II. Who draws the map
  "09": "To know what a change reaches, a tool needs a map: which part uses which. So who draws it?",
  "10": "In JavaScript, each part carries a list of the parts it uses, written by people. Turborepo draws its map from those lists.",
  "11": "Nx starts from the lists too. But with its JavaScript plugin, it also opens the code, and looks for what each part really uses.",
  "12": "Say someone works on the price, uses the tax, and forgets to put it on the list. The shop still builds, and still works. Nobody notices.",
  "13": "Then the tax goes up. On Turborepo's map, nothing uses it. So it builds one part, takes eleven from memory, and reports success. The lamp still costs a hundred and twenty.",
  "14": "Nx found the tax in the code. So it builds all six, and the lamp costs a hundred and twenty-one.",
  // III. Wrong, and green
  "16": "So is Nx always right? No. Both tools also believe their settings. Tell Nx that a part changes only when its own files do, and it skips the price: its own files never changed.",
  "17": "Same ending: eleven from memory, success, and a lamp at a hundred and twenty. The wrong answer even comes faster, in less than half the time.",
  "18": "A green check speaks for what ran, not for what was skipped. So with either tool, try this once: change something at the bottom, and see if the top is built again.",
  // The close
  "19": "Which one do you need? If your lists tell the whole story, Turborepo is small, quick, and enough. If nobody can keep them true, or half your project is Java, which Turborepo can't read, Nx is the one you need. But there's more to learn.",
  "20": "Both remember the work. Turborepo trusts your lists. Nx goes and looks.",
};
