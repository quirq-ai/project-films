// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["AGENTS.md", "agents dot M D"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Put one AI model behind ten coding agents, and they still don't behave the same. Why not?",
  "02": "Here is a test. All ten get the same job, in one sentence: change one line in one file. Then they are left alone. Six change the line. Four do not.",
  "03": "A real model can answer differently each time. So this test used a stand-in, which answered with the same change all ten times. That leaves only the program around the model. It is called the harness.",
  "05": "The model cannot open your file. It only reads what it is sent. So the harness writes it a letter, with your sentence, some instructions, and a list of tools the model may ask for.",
  "06": "Each harness writes that letter in its own way. The shortest came to about one page, and the longest to eighteen. Most of it is directions: one harness describes twenty-seven tools, and another describes none.",
  "07": "And even a long letter can leave something out. Many projects keep notes for agents, in a file such as AGENTS.md. This folder had four such files. The ten harnesses made five different choices, and three sent none at all. A model cannot follow notes it never sees.",
  "09": "Now the model answers. But it cannot touch your file, so all it can do is ask. First, show me the file. Then, replace this line with that one.",
  "10": "How to ask is up to the harness. Most want the old line and the new line. One wants a typed command, and one wants the whole file again. No two of the ten spell it quite the same way.",
  "11": "Then the harness decides. Six make the change right away. One offers no editing tool when nobody is there. One keeps the folder read only. And two want a person to say yes. There are your six, and your four.",
  "13": "Reading the file is one step, and changing it is another. Between steps the model remembers nothing. So each time, it has to be given the whole letter again, with a little more at the end.",
  "14": "Now add up the pages. To change that one line, the lightest harness sent about one page, once. The heaviest sent its eighteen pages three times, a little longer each time: fifty-five in all. You pay for what the model reads, and repeats are cheaper, but not free.",
  "15": "Is a short letter better, then? This test cannot say. A stand-in shows what was sent, not whose work is good. In a published test with real models, swapping the harness moved one model's score by seventeen points. Even so, the choice of model usually mattered more.",
  "16": "So, ten agents, one model. The model answers. The harness decides what it sees, what it may do, and what you pay for.",
};
