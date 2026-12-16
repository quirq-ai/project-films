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
export const ACCEPT = [
  ["ninety thousand", "90,000"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You tap, and your castle starts a new tower. It needs eight hours, so you close the game and go. What is running while you are gone?",
  "02": "The screen was counting down, so it feels as if something must still be counting, somewhere.",
  "04": "But look at what your tap did. The game's server keeps a table, with one row for each castle. It looked at the clock, added eight hours, and wrote the answer on your row: one number. Then it was done.",
  "05": "When you come back, it compares two numbers: the clock, and your row. It works like a sundial. Nothing in it moves, and it is right whenever you look.",
  "07": "Is one number enough? We built a small game, two ways. One server counts, the way you imagined. We tapped at nine, switched it off, and on again at five. It still had eight hours to go.",
  "08": "The other one has only the number. We switched it off for just as long, and the tower was finished, at five on the dot.",
  "09": "So at five, nothing happened. Only the answer changed, for whoever asks next.",
  "10": "But some things can't wait to be asked, like telling everyone that a contest is over. Those need a real alarm: one for each contest, not one for each castle.",
  "12": "Left on, the counting server looks at your castle twenty-eight thousand eight hundred times. The other one looks twice. Make the wait eight seconds, or eight years: it is still twice.",
  "13": "So the server doesn't need the wait. Nobody is building anything. The eight hours are for you.",
  "14": "That is why the same number goes to your phone. At five it rings, even with the server off: your tower is ready. This has a name: play by appointment.",
  "15": "Does it bring people back? One test says: a little. A puzzle game tried a forced wait on ninety thousand new players. Where it came early, nineteen in a hundred were back after a week. Where it came late, eighteen.",
  "16": "Is it fair? Ask what you lose by staying away. Your tower just waits. But some games take something back. For those, the age label used in most of Europe now says twelve, not seven.",
  "17": "So what is running while you are gone? Nothing. A timer is one number on one row. And the same number calls you back.",
};
