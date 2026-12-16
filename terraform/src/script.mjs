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
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You type terraform plan. Nothing gets built, but an answer comes back: three to add. What did it just work out?",
  "02": "Terraform builds things in the cloud from a text file. This one asks for a database, a place for photos, and a password. Follow the password, and watch where it ends up.",
  "04": "Which of the three comes first? The file doesn't say. Shuffle the blocks any way you like, and the plan comes out the same.",
  "05": "But look inside the database block. Its password line just names another block. One mention, one arrow: the database needs that first.",
  "06": "Do that for every mention, and the file becomes a map of what needs what. The password and the photos need nothing, so they can start together. The database waits.",
  "08": "Now Terraform has the order. But it has no idea what a database is. So it starts another program that does, called a provider. Anyone can write one.",
  "09": "Then Terraform asks. What can you make? Is this written right? What would you do? In one test, a single plan started its provider three times, once per question.",
  "10": "The last answer depends on what's already on record. Here, nothing is, so all three are new. And that's your three to add.",
  "11": "But this plan has gaps. The database has no address until it's built. The password isn't made yet either, and the screen already hides it: sensitive value.",
  "12": "So far, nothing is real. Say yes, and Terraform walks the map while the providers build. The password and the photos come first. Then the password moves along the arrow.",
  "13": "With that gap filled, Terraform asks about the database again. If the answer isn't the one you approved, it refuses to build.",
  "15": "All three exist now. But if Terraform forgot them, the next plan would say three to add again. So it writes down everything it made, in one file, called the state.",
  "16": "Change nothing, and run the plan again. Same words, different answer: no changes. All three are on record now, just as you wrote them.",
  "17": "But to notice a change, Terraform has to remember every value, and the password is a value. So there it is, in the state file, in plain text. Sixteen characters. Twice.",
  "18": "The screen hides it. The file doesn't. So guard that file like the password itself. Newer versions of Terraform can pass a password along and keep no copy.",
  "19": "But that file only knows the past, so a plan is not a promise. In one test, a plan with a made-up login still said thirty-six to add.",
  "20": "So what did it work out? Your words say what needs what. Other programs say what to do. One file says what's already there. Together, they say: three to add.",
};
