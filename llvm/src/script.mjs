// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["Decimals", "Decimuls"], // said plainly, the middle of the word was swallowed
  ["has to read", "has to reed"], // left alone, it was said "has to red"
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "These six lines of code add up a thousand numbers. But the chip that does the adding can't read a single line. So how can it run them?",
  "02": "A chip reads only bytes. These four mean: add two numbers. So a program called a compiler turns your lines into bytes, one rewrite at a time.",
  "04": "First, the compiler has to read. A file is only a row of characters, so it gets cut into words and signs: forty-one of them.",
  "05": "But a row of words doesn't say what belongs where. So they go into a tree. Now the adding hangs under the loop: that's the part to repeat.",
  "06": "But a chip can't follow a tree. It does one small thing, then the next, and sometimes jumps back. So the tree becomes a list: thirty-three small steps.",
  "07": "No real chip knows these steps, and that's on purpose. Languages like Swift and Rust become the same kind of list, so the tools that improve it are built only once. The list and its tools are called LLVM.",
  "09": "The list needs improving, because the first version is careless. For every number, it goes to memory nine times, and only one of those trips is for the number.",
  "10": "So more than a hundred passes go over it, each looking for one thing to fix. Most find nothing. One sees that only the numbers have to come from memory, and twelve steps are left.",
  "11": "That's more than twice as fast, but now it's stuck. Each sum waits for the one before, so it adds one number per tick of the chip's clock.",
  "12": "So another pass, later on, does something strange: it makes the list longer. Now sixteen totals grow side by side, and are joined at the end. Forty-six steps, and six times faster.",
  "13": "Nobody asked for sixteen totals. But it's allowed, because whole numbers add up the same in any order. That's the one rule: a pass may change anything except the answer.",
  "14": "That rule can also say no. Decimals are rounded at every sum, so another order can change the answer. They go back to waiting in line, and take more than twelve times as long.",
  "16": "The finished list still has to fit this chip. Each step is swapped for instructions the chip really has. An Intel chip would get different ones.",
  "17": "The list had forty named values. A chip has no names, only a few dozen places to keep things. So the values take turns, and fourteen places are enough.",
  "18": "Last, each instruction becomes a number, four bytes long. Forty-one of them make a hundred and sixty-four bytes, and here are the four from the start.",
  "19": "So how can a chip run code it can't read? It doesn't. Your lines were rewritten, again and again, each time closer to the chip, never changing the answer, until only bytes were left.",
};
