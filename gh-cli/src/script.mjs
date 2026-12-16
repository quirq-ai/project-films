// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  // gh is said as its two letters. Written "G H" the voice drops the H at a pause; hyphens also
  // keep one spoken word for each written one, so the captions stay in step.
  ["gh pr create", "gee-aitch, pee-are, create"],
  ["gh prints", "G.H. prints"], // after a full stop, in 11, only this spelling keeps the H
  ["gh", "gee-aitch"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["gh pr", "g h p r"], // the letters, heard one by one
  ["four hundred", "400"], // the same number
  ["gh", "g h"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You type gh pr create, and a moment later there's a pull request on GitHub. Who made it?",
  "02": "Say you and a friend are making a guide to birds, and the shared copy is on GitHub. You've drawn a heron, and saved it with Git, on a branch of its own. So far, it's only on your computer.",
  "03": "To get it into the guide, you make an offer: here's my work, please take it in. On GitHub, that's called a pull request.",
  "04": "That means two things have to reach GitHub: the work, and the offer. Git is the railway, and carries the work. The telegraph beside it is gh, a program from GitHub, and it carries messages.",
  "06": "But gh starts by knowing nothing about your project. So it asks Git: which branch is this, and where's the shared copy? In our run, that took eleven questions.",
  "07": "One answer matters most: your heron was never sent. Carrying it is no job for a telegraph. So gh starts Git once more, and Git takes the branch to GitHub.",
  "08": "Now GitHub has your heron, but there's still no offer. And Git can't make one: a pull request is a page at GitHub, and only GitHub can open it.",
  "10": "That leaves gh one thing to do: ask. Its message says, please take the branch heron into the main line. It's under four hundred characters, and none of it is your drawing.",
  "11": "GitHub checks your login, opens pull request number seven, and sends back its address. gh prints that, and stops. Does it keep a copy of the page? We looked in every folder it could write to, and found none.",
  "12": "All gh ever knows is what it hears back. What if the answer gets lost? We built a stand-in for GitHub, and cut the line just after it opened the page. gh reported a failure. The page was there all the same.",
  "13": "So an error doesn't mean that nothing happened. Look before you ask again. For a pull request, gh does that by itself. For a bug report it didn't, and ours became two.",
  "15": "And since the page is at GitHub, your computer can be off. Your friend opens it on a phone, and writes: lovely bird, but the legs are too short.",
  "16": "You draw longer legs, and send them with Git alone. The page shows the new heron, because your offer named a branch, not a drawing.",
  "17": "Your friend presses merge. GitHub joins your branch to the main line, and the heron is in the guide. gh had no part in it.",
  "18": "So who made the pull request? GitHub did. Git carried your work there. And gh? It asked.",
};
