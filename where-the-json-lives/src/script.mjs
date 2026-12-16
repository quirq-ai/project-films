// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["SQLite", "S-Q-L-ite"],
  ["it live", "it liv"], // "to live", not "a live show"
  ["JSON live", "JSON liv"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["JSON", "J son"], // said "jay-son"
  ["JSON", "Jason"],
  ["four", "for"], // homophones
  ["know", "no"],
  ["colour", "color"], // the same word
  ["2024", "20 24"], // said "twenty twenty-four"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Someone left a blue umbrella on tram four. The lost property office writes a record: plain text, with a name for every fact. That's JSON. Where should it live?",
  "02": "The simplest home is a file, named after the umbrella's tag: ten forty-two. If all you ever do is ask by tag, you're done.",
  "04": "But nobody who loses an umbrella knows its tag. They ask for a blue one. A folder knows only the names of its files, so the program has to open all twenty thousand.",
  "05": "So hand them all to a program that keeps them, and can answer questions about what's inside: a database. Ours is SQLite. It's forty times faster, but it still reads every record.",
  "06": "It can't know what you'll ask, so tell it. One line, and it keeps a list on the side, sorted by thing, then colour. That's called an index.",
  "07": "Now it goes straight to the blue umbrellas, in less time than it takes to open one file. Ask for a wooden handle, and it reads everything again. So first, know what you'll ask.",
  "09": "Now the record has to change, because the owner takes her umbrella home. In a file, a program reads the whole text, adds \"claimed\", and saves it all again.",
  "10": "But another program is checking the shelves, with an older copy. It adds \"seen today\", and saves over the top. \"Claimed\" is gone. The record says shelf three. The umbrella is out in the rain.",
  "11": "We ran two programs like that at full speed, a thousand changes each. Almost half were gone. No error, no warning.",
  "12": "A database loses them too, if you hand it back a copy. So tell it only what to change, and it makes the two take turns. All two thousand were kept.",
  "13": "A count of visitors could stay in a file: lose one, and nobody minds. Her umbrella can't. So second, know what a lost change would cost you.",
  "15": "All this has a price. Any program can read a text file. Now you need SQLite to read your own records. So who owns it?",
  "16": "It can matter. In 2024, the company behind another well-known database changed the terms for every new version. It was theirs to change.",
  "17": "But nobody owns SQLite's code. Everyone who wrote it signed a paper giving it away, and the papers are in a fireproof safe.",
  "18": "And you can always leave. All twenty thousand records came back out as files, not one letter changed. So third, know who could take it away.",
  "19": "SQLite has a limit: it lives on one computer, and every change waits its turn. If many computers share the records, you need a database on a server. Ask it the same three questions.",
  "20": "So where should your JSON live? Somewhere that answers what you'll ask, keeps what you can't lose, and can't be taken away.",
};
