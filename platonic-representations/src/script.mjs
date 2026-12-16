// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["2024", "twenty twenty-four"],
  ["2026", "twenty twenty-six"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["models'", "model's"], // the same sound
  ["levelling", "leveling"], // the transcriber's spelling
  ["2024", "20 24"], // said "twenty twenty-four"
  ["2026", "20 26"], // said "twenty twenty-six"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Show a violin to an AI that only looks at pictures. Give the word to one that only reads. Do they end up with the same picture of the world?",
  "02": "You can't just compare their insides. Each one turns the violin into its own long row of numbers, and the rows aren't even the same length.",
  "04": "So ask both the same thing. Out of a thousand emoji, which ten are most like a violin? One gets the pictures, the other gets only their names.",
  "05": "The one that sees picks a guitar, but also a boot and a pushpin: things shaped a little like a violin.",
  "06": "The one that reads picks a microphone, a musical keyboard, even a necktie: words from the same kind of story.",
  "07": "Three things are on both lists: the guitar, the trumpet and the saxophone. Three of ten, and most things do worse.",
  "08": "Is that luck? Try it with all thousand, then shuffle the names and try again. With the right names, the lists match more than five times as often.",
  "09": "And it isn't just emoji. The 2024 paper behind this test used images from Wikipedia and their captions. The better a model was with words, the more it tended to agree with the ones that see. At best, sixteen in a hundred matched.",
  "11": "Why would they agree? Plato imagined prisoners who see only shadows on a cave wall. A picture and a sentence, the authors say, are two shadows of one real thing.",
  "12": "See enough shadows, and you may work back to the thing itself. So every good model would end up with the same picture. That's the Platonic representation hypothesis. It isn't proven, and they say so.",
  "14": "But the same picture would mean the same details, and a thousand things is a small crowd. In 2026, another team let it grow to fifteen million.",
  "15": "They gave one model of each kind the same test. Before, thirteen in a hundred matched. Now it was less than one. And the test still works: two reading models barely changed.",
  "16": "Why? A small crowd has one violin, so both settle for the guitar. A huge one has violins everywhere, and each model picks its own: the same pose, or the same words.",
  "17": "So let the list grow with the crowd, always the nearest one in a hundred, and the agreement holds steady. They share the rough outline, not the details.",
  "18": "And it isn't all the models' fault. One caption leaves out a lot of a photo. With five, another study found, the match nearly doubles.",
  "19": "Will bigger models agree more? Nobody knows. For the newest ones, the climb seems to be levelling off.",
  "20": "So do they end up with the same picture of the world? The same rough outline, and not by luck. Both put the violin near the guitar. But the closer you look, the less they agree.",
};
