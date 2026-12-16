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
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "A file gets smaller. What did it lose?",
  "02": "Take a lighthouse's log for one night: every minute, one line each for the lamp, the wind and the door. Zip it, and it's six times smaller. Unzip it, and every letter is back.",
  "03": "That's compression, and it lost nothing. But another way to shrink it, with nearly the same name, keeps almost nothing. Only one of them can be undone.",
  // I, Folded
  "05": "First, how can a file shrink and lose nothing? Take one line: twelve minutes past two, lamp lit. Each letter is eight ones and zeros, called bits, so that's one hundred and twenty.",
  "06": "But most of it was already written, ten minutes earlier. So zip leaves a note: go back four hundred and fifty letters, and copy fourteen. The only new letter is a one.",
  "07": "Then everything gets a code, short for what's common and long for what's rare. So the line takes fifteen bits, not a hundred and twenty.",
  "08": "One minute later, the lamp goes dark. That's new, so zip has to spell it out. After the night's first minute, no other line costs as much: over four times an ordinary one.",
  "09": "So the more you could have guessed, the less it costs. And nothing is lost: follow the notes, and every letter comes back.",
  "10": "Then why not zip the zip? The second time, it gets smaller again, because the notes themselves repeat. The third time, it grows. Nothing is left that zip can guess.",
  // II, Torn off
  "12": "So to get much smaller, something has to go. What can go depends on who's asking. On shore, a board shows only how the lighthouse is now.",
  "13": "For that, only the newest line about each thing matters. So keep those three, and drop the rest. That's compaction, and many databases do it all day.",
  "14": "Nearly three thousand lines become three. That's almost a thousand times smaller, not six. And the board can't tell the difference.",
  // III, Last night
  "16": "But that night, a boat ran onto the rocks. Nobody was hurt. The skipper says the lamp was dark. The three lines say: lamp lit.",
  "17": "They're not wrong: the lamp is lit now. But the line from thirteen minutes past two is gone, and nothing in those three can bring it back.",
  "18": "The zip still has it: the very line that cost it so much.",
  "19": "So before you compact, ask if anyone will want the past. If they might, zip it first and put it away.",
  "20": "But the names don't always keep their promise. A photo is usually compressed by dropping what you won't notice. And an AI tool compacts a long chat into a summary, which can lose what you still need.",
  // the close
  "21": "A file got smaller. What did it lose? If it was compressed like this one, nothing: it says the same in fewer bits. If it was compacted, the past: only the present is left.",
};
