// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [["LeJEPA", "luh JEPA"]];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote]. Both are the name said right ("JEP-uh",
// "luh JEP-uh") in the transcriber's own spelling.
export const ACCEPT = [
  ["JEPA", "jeppa"],
  ["JEPA", "geppa"],
  ["LeJEPA", "la jeppa"],
  ["LeJEPA", "la geppa"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A card covers part of this photo. What's behind it? The rest of a cup, and you knew without drawing it. Could a machine learn how the world works that way?",
  "02": "Some of it, yes. There's a trap on the way, and a robot at the end.",
  "04": "Start with a game. Cover a piece of a photo, or the next moment of a clip, and ask a machine what's there. The picture is its own answer key. Nobody labels a thing.",
  "05": "You could ask for a drawing. But leaves move in that window, and nobody can guess each one. Train a small machine to draw, and nearly nine tenths of its error is leaves.",
  "06": "So ask for a description. A helper sees the whole photo, and sums up the hidden piece as a list of numbers. It can keep the cup and skip the leaves.",
  "07": "The machine sees only the rest, and guesses that list. The closer the guess, the better its score. Nothing is drawn. That's a JEPA.",
  "09": "But who is the helper? The machine itself. If it describes everything the same way, every guess is right.",
  "10": "Left alone, a tiny JEPA finds that out. Within a hundred rounds its score is all but perfect. But a cup on the left, a cup on the right and no cup get the same eight numbers. That's called collapse.",
  "11": "So the helper needs a guard. Make it a slow copy, an average of the machine's past selves. It works if it stays slow, and people still argue about why.",
  "12": "A newer guard needs no copy. It puts every description on a map, and they must spread into a round cloud, never one spot. That's LeJEPA.",
  "13": "With either guard, the tiny JEPA scores hundreds of times worse. But now it knows where the cup is, every time.",
  "15": "Past the trap, it starts to expect things. Slide the cup, and its guess holds. Make the cup jump, and the error leaps. Shake every leaf, and nothing.",
  "16": "So add a push. If the arm nudges the cup, what will the next picture mean? Guess that, and you have a world model.",
  "17": "Now it can plan. Show it a photo of the goal. It tries hundreds of moves in its head, makes the best one, and looks again. To a collapsed one, every move ends at the goal.",
  "18": "And on a real arm? A full-size JEPA, in two labs new to it, put a cup in the right place, eight times in ten. Planning a move took sixteen seconds. A model that makes video took four minutes.",
  "19": "But JEPA isn't best at everything. On clips about motion, it beat the three photo models tested beside it. On naming what's in a photo, all three beat it.",
  "20": "So what's behind the card? The machine guesses what the hidden part means, not what it looks like.",
};
