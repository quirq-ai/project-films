// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["iai-memory", "IAI memory"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "How can an AI agent remember you without telling anyone? Say you tell it: No calls before ten. I walk my daughter to school. It's a small remark, and it says where a child is every morning.",
  "02": "The model inside it keeps nothing between conversations, so something has to write that down. The easy place is another company's server, and then somebody new knows.",
  "04": "First, catch it at home. In an open project called iai-memory, a small script adds your message to a file on your disk as you press Enter.",
  "05": "It keeps your own words, not a summary. A summary would have to guess today what you'll need next week.",
  "06": "But your own words are private. So each message is soon locked, with a key made on your machine. Without it, the words are noise. A few working copies stay open, so it's only as safe as your own computer.",
  "07": "Next week, though, you'll use other words. So a small model turns the message into numbers that say what it's about. That happens at home too, because such numbers can often be turned back into words.",
  "09": "By the seventh night there are forty remarks, in the order you typed them. That's a heap, not a memory. So the program learns when you're usually away, and sorts then.",
  "10": "It groups what belongs together: the morning walk, the school play, the early closing on Friday. The group gets a summary no AI writes: just the first words of each, with links back.",
  "11": "It also lets go, or the heap would only grow. What nobody needs for thirty days is set aside, and a week later it's deleted, unless you pinned it.",
  "13": "This remark is needed sooner. After seven days you ask: can the client phone me at nine on Thursday? Not one word is the same, but as numbers the two are close. Your sentence comes back, and the agent says: better after ten.",
  "14": "Then life changes. You say: she takes the bus now, nine is fine. Nothing is overwritten, so two sentences disagree. Which one comes back first?",
  "15": "Often, the old one. In the project's own test, the outdated sentence came first for eight changed facts out of ten. The numbers say what a sentence is about, not whether it's still true.",
  "16": "So the program has to know what the numbers can't. Once the agent files the new sentence as a correction, the old one is marked out of date. It may no longer stand above the new one.",
  "17": "Two things still leave. To use a memory, the agent shows it to its model, which may run in the cloud. And at night, one short note about your day goes there too, unless you switch that off. That's nobody new. But it isn't nobody.",
  "18": "So that's how an agent can remember you and tell nobody new. Keep your own words at home, let the night sort them, and hand over only the few lines it needs.",
};
