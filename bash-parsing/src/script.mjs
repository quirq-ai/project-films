// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [
  ["cp", "C P"], // the copy program, said as its two letters
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. Listen to the line once before you add a pair.
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This line should make a dated copy of a file called my notes. You press Enter, and it fails: not a directory. But nobody mentioned a folder. So what did your shell see?",
  "02": "The shell is the program that reads what you type. This one is bash, and it reads your line twice, looking for something different each time.",
  "04": "First, the shape. Bash goes letter by letter, and a space ends a word. That's cp. That's dollar file. It stands for my notes, but bash doesn't look that up yet.",
  "05": "Then it meets a quote mark, and the rule changes. From here to the closing quote, a space is just another character.",
  "06": "But the next quote mark isn't the closing one. It belongs to a command inside the brackets. So bash steps inside, works out the shape of that one, and steps back out. Three spaces, and it's all one word.",
  "07": "Two ampersands, two more words, and it has the shape: two commands, the second only if the first one works. Nothing has run yet. And where you see my notes, bash still sees five characters: dollar file.",
  "09": "But cp, the program that copies, has no idea what a dollar sign means. So just before starting it, bash reads each word again, to fill it in.",
  "10": "Dollar file becomes my notes. But this one is bare, with no quotes around it, so bash cuts the value at its space. One word is now two.",
  "11": "The next word is in quotes. Bash runs the command in the brackets now, before the copy has even started, and puts its answer there: today's date.",
  "12": "Then dollar file again, with the same value. But these quotes protect it: no cutting. It all stays one word, spaces included.",
  "13": "So cp starts with three names instead of two. Given three, it wants the last one to be a folder, to put the others in. It isn't one. That's your error.",
  "15": "If a value can add a word, could it add a command? We hid one in each of ten thousand file names. Typed into the line, about half of them ran. As a value, not one did.",
  "16": "None could, because the shape was settled before bash looked at any value. By then, even a semicolon, which starts a new command, is just another character.",
  "17": "But that order has a price. Ask bash to check the line without running it, and it has no complaints: the shape is fine. It even works, until a name comes along with a space in it.",
  "18": "So bash can't warn you. But two more quote marks are enough. The second reading keeps the name whole, cp gets two names, and the copy is saved.",
  "19": "So what does your shell see when you press Enter? Your line, twice. Once for its shape, and again, word by word, just before it runs.",
};
