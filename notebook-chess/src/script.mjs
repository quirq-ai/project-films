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
export const SAY = [];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
// Both are the same sounds with the compound split in two by the transcriber.
export const ACCEPT = [["chessboard", "chess board"], ["scoresheet", "score sheet"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "A chessboard in blue biro on lined paper. Make a move, and the page plays back.",
  "02": "This is Notebook Chess: a complete chess engine and a doodled board, in three plain JavaScript files.",
  "04": "Pick your opponent: the doodler, the classmate, the club player, or the one who shows off.",
  "05": "Touch a piece: dots show where it can go, red rings what it can take. Every move goes on the scoresheet.",
  "06": "Take a move back, flip the board, or play black, and the opponent moves first.",
  "08": "Each opponent searches one to four turns deep, then adds random noise to each move's score, so the easy ones blunder like people.",
  "09": "It scores a position by material, a pawn a hundred, a queen nine hundred, plus a table that rewards good squares.",
  "10": "Every move is tried on the board and kept only if its own king is safe. None left means mate, or stalemate.",
  "11": "Every line is nudged off true, and each outline is drawn twice. Its own seed keeps the wobble the same, frame after frame.",
  "12": "Your move. Notebook Chess: chess played on the back page of a maths book.",
};
