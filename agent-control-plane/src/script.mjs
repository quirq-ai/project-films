// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["XO", "X O"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["Claude", "clawed"], // the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Here are four AI agents. You can ask them all the same question. But an app has to ask each one in its own way. So how can one app talk to all four?",
  "02": "Take a small question: what is seventeen times twenty-three? Two of these agents are programs the app has to start, and write to. The other two are already running, and answer at a web address.",
  "03": "You could write that into the app: if it's Claude Code, do this; if it's Codex, do that. But it also needs each one's history, its costs, its sign-in. In one real app, that's fifty-four places, and a fifth agent could mean changing them all.",
  "05": "That app, XO Space, has a rule instead. Its main part, the core, may not contain any agent's name. Nearly five hundred files, and none may say who they're talking to.",
  "06": "But it still has to find each agent. So each one has a card, with plain facts: which program it is, how to install it, where it keeps its files.",
  "07": "A card can't hold a conversation, though. So each one also has a translator: code that can talk to that one agent.",
  "08": "But the core can't call a translator by name, either. So the name travels with the question, as a label. The core takes both to one door, and it opens on the translator that fits.",
  "10": "Now send the question four times, and change only the label. Each translator puts it the way its agent needs. Claude Code gets a message, Codex gets a numbered request, and the other two get a call at their web address.",
  "11": "The answers come back just as different. To say one number, Claude Code wrote fourteen lines, and Codex sixteen. Each translator picks out what the app needs, and you see the same thing four times: three hundred and ninety-one.",
  "13": "If the core really doesn't know who's there, anything should fit. So we tried a calculator, the small one that comes with this Mac. The app turned it away. So we gave it a card and a translator: twenty-six lines in all.",
  "14": "We started the app again, and asked once more, with calculator on the label. Three hundred and ninety-one. And the fifty-four places? Not one had changed.",
  "15": "That only works while everyone keeps the rule. So a test reads the core's code, and fails if a name turns up. We wrote calculator into one file, and the test caught it.",
  "16": "But the differences haven't gone. They've moved. The door is about a hundred lines long. The four translators behind it are over twenty thousand. And when an agent starts to talk differently, its translator has to learn it.",
  "17": "So how can one app talk to four agents? It doesn't. It knows one door, and behind it, every agent has its own translator.",
};
