// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Pick by ear: render
// one line in several voices (node scripts/kokoro.mjs audition "<line>") and let the requester
// choose. speed is Kokoro's multiplier: lower is calmer.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs). Longer forms come first, so "xo-dev" and
// "xo@xo" are respelled before "xo" alone.
export const SAY = [
  ["xo@xo", "ex-oh at ex-oh"],
  ["xo-dev", "ex-oh dev"],
  ["XO's", "ex-oh's"],
  ["XO", "ex-oh"],
  ["xo", "ex-oh"],
  ["/mcp", "slash M-C-P"],
  ["MCP", "M-C-P"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. A respelled brand often lands here: "quirq"
// said as "kwirk" comes back as "quirk". Listen to the line once before you add a pair.
export const ACCEPT = [
  // "ex-oh" is how XO is said; the transcriber writes it as one word.
  ["XO", "exo"],
  ["XO's", "exo's"],
  ["xo@xo", "exo at exo"],
  // the transcriber's spellings of the name, all said the same way
  ["Claude", "clawed"],
  ["Claude", "claud"],
  ["Claude", "clod"],
  // "sign in to" written as the transcriber hears it
  ["in to", "into"],
];

// A respelling matches a whole word, which may start with a dot or a slash ("/mcp").
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`(?<![\\w.@/-])${esc(w)}(?![\\w@-])`, "g"), s), text);

export const LINES = {
  "01": "From Claude Code, manage your Launchpad apps, or hand a coding task to your own Agents Hub and check back later.",
  "02": "XO plugins for Claude Code: a marketplace, xo, with two plugins, one for XO and one for its dev environment.",
  "04": "A marketplace is one catalog file in a repository: its name, and each plugin with the folder it lives in.",
  "05": "Each plugin holds three parts: XO's MCP server, with tools for your apps, and two skills, launchpad and agents-hub.",
  "06": "Add the catalog, install the plugin as xo@xo, then sign in to its server through /mcp.",
  "07": "The launchpad tools act on your real apps, so the skill has six rules: look up, ask, confirm each change, then check.",
  "09": "Ask Claude to run something on your hub. The task gets its own sandbox there, and Claude reads the result later.",
  "10": "The first time, Claude shows a link and a code. Approve it in any browser, even when Claude runs over SSH.",
  "11": "The token stays in a file only you can read, and sees only the tasks it starts.",
  "12": "One catalog, two plugins, and Claude Code reaches your apps and your own hub. XO plugins for Claude Code.",
};
