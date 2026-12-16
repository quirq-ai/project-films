// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["coloured", "colored"], // one word, two spellings
  ["grey", "gray"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "Which compression is best? Here's a strong one. This film began as more than thirty-five gigabytes of coloured dots. The file we made is hundreds of times smaller.",
  "02": "So is that the best one? Try it on the rest of the film's folder. It holds the words you're hearing, a photograph of a cat, and a log with a line for every picture in the film.",
  // I, What is it?
  "04": "Start with the cat. A film's compression drops what your eye won't notice, and so does a photo's. Here's the cat, twice. One file is fifteen times smaller. Can you tell which?",
  "05": "It's the left one. Nineteen dots in twenty have changed a little, and your eye forgives them all.",
  "06": "Now do the same to the words. Change a dot a little, and it looks the same. Change a letter a little, and b becomes c. Nine letters in ten come back wrong.",
  "07": "What the words want is every letter back. So where the same letters come again, just point back to them. That's what zip does: five times smaller, and nothing lost.",
  "08": "Then is zip the best one? Not for pictures. It makes the film a few times smaller, not hundreds. It needs exact copies, and pictures rarely have them.",
  "09": "What a film does have is near copies. Each picture is almost the one before, so a film's own compression writes down only what changed.",
  "10": "So every compression is a guess at what the file is: letters that come again, dots your eye forgives, or pictures that hardly change. The best is the one that guesses right.",
  // II, How will it be read?
  "12": "So pick the smallest that guesses right? That depends on how it will be read. A newer format would make this film less than half the size, but it might not play for one viewer in five. Ours plays almost everywhere.",
  "13": "Then we made it a little bigger, so you can jump to the middle. If every picture were only changes, the player would have to start from the beginning. So every few seconds, one is kept whole.",
  "14": "The log has the same trouble. Zip it in one piece, and to read one line you unpack every line before it. So we zip it a hundred lines at a time, and it takes only a little more room.",
  // III, Leave it alone
  "16": "Now each file has what it wants. Zip the whole folder, and almost nothing shrinks, because the guessing is done. And the smallest file, the title, comes out nine times bigger: zip puts a label on everything it packs.",
  "17": "Compress the film its own way again, and it comes out bigger, and a little worse. What was dropped doesn't come back. So leave it alone, and keep a master copy, many times the size.",
  // the close
  "18": "So which compression is best? None, until you know what the file is, and how it will be read.",
};
