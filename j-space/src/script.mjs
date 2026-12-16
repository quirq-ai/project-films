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
export const ACCEPT = [
  ["it's", "its"], // the same sound
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Ask an AI for the number of legs on the animal that spins webs. It says eight. Nobody said spider: not you, and not the AI. So what was it thinking about before it answered?",
  "02": "You could open it up and look. Your question climbs through layer after layer, and an answer comes out at the top. But each layer is only rows of numbers, with no labels.",
  "04": "First, how to read them. Push the numbers a tiny bit, and see which words the AI becomes more likely to say. Researchers at Anthropic did that in a thousand texts, and kept the average.",
  "05": "The average washes out whatever belongs to one text. What stays is one pattern for each word. When spider's pattern shows up, the AI is ready to say spider, even if it never does.",
  "06": "So read our question, two thirds of the way up. One word comes out on top: spider. Higher up it's legs, and then eight. The spider was in there, unsaid.",
  "07": "How many words does it hold like that at once? Usually about twenty-five. Words, not ideas: several can belong to one thought.",
  "08": "The place they share is called the J-space, after the Jacobian, the maths of a tiny push. It's less than a tenth of all the activity. So is this where the thinking happens, or only an echo of it?",
  "10": "There's a test for that. If it's only an echo, changing it should change nothing. So take out spider, put in ant, and leave everything else alone.",
  "11": "And the AI says six: the number of legs on an ant. It wasn't an echo. The answer was leaning on a word that nobody said.",
  "12": "Once could be luck. So they tried fifty questions that hide a step in the middle. The answer followed the new word seven times in ten.",
  "14": "That leaves everything we didn't read. To see what it does, blank out the words. The AI still speaks fluently, but questions like ours go from nearly always right to mostly wrong. Plain talk gets by without the small space. Working something out in its head doesn't.",
  "15": "Even the part we did read has gaps. It misses thoughts that don't fit in one word, and it can't show how words join. You see spider, legs and eight, not that a spider has eight legs.",
  "16": "And most of this was measured by Anthropic, on its own AI, Claude. Others have tried AIs that anyone can open up. The spider turned up there too, but fewer swaps worked.",
  "17": "And none of it tells us whether an AI feels anything. The authors say that themselves.",
  "18": "So what is an AI thinking about before it answers? This time, a spider. Usually about twenty-five words at once, in a small space you can read, and even write to.",
};
