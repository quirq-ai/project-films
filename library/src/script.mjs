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
export const SAY = [["id", "I D"]];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [["main", "maine"]]; // a homophone: the branch name said right, spelled as the state by the transcriber

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "One repository, and in it a branch for every GitHub project you want to keep.",
  "02": "This is library. Main holds the tool and the index, and attic keeps the projects you retire.",
  "04": "Each branch takes its project's GitHub name, owner slash repo. Clone that one branch, and you have the project.",
  "05": "The tool fetches the one upstream commit and commits its tree unchanged, so the copy's tree id is upstream's own.",
  "06": "No open license, or over fifty megabytes, and the branch keeps only a pointer: the address, the commit, and the tree.",
  "07": "A likely key or token stops a copy, naming the file and line. GitHub workflows do too, until Actions is off.",
  "09": "Update fetches only projects that moved. Each new version is a child of the last, and your commits are merged in.",
  "10": "Retire squashes a project into one commit on attic, and deletes its branch.",
  "11": "On GitHub today, the library has two branches, main and the one its pull request came from, and no projects yet.",
  "12": "That is library: one repo, one branch per GitHub project.",
};
