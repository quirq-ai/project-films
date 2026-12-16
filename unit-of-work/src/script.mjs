// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["quirq", "kwirk"],
  ["AI uses", "AI uzes"], // the verb; the voice said the noun ("some uses")
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["quirq", "quirk"], // the respelling, heard as the English word
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "We count what AI uses: every word it reads, every word it writes. But what counts the work it finishes?",
  "02": "Take one job, from a public test. An AI agent runs the help desk of a made-up shop. A customer has quit gaming, and wants to send back all their gear: a keyboard and a mouse.",
  "04": "The agent opens an order, files a return, and says it's done. The customer says: thank you, that's all I needed.",
  "05": "For one real support tool, that thank you is the check: the chat counts as resolved, and it's charged for.",
  "06": "But look at the shop's own record. The keyboard is coming back. So is a camera, a wrong guess the customer said yes to. The mouse was in a second order, and nobody opened it.",
  "07": "Newer agents do it too. In this same shop, almost half of their failures ended with the agent saying done.",
  "09": "Would the bill have told us? The test ran this job four times. Three tries got it right, for three or four cents each. The one that went wrong cost the most.",
  "10": "Four tries prove nothing, so we counted three thousand more, from nine newer agents with harder jobs, at a bank. For all nine, failing took more than finishing. Two thirds of everything they used went into tries that failed. The bill counts trying, not finishing.",
  "12": "So don't ask the agent or the bill. Look at the record. But a record can't say what was wanted. So first, write down what done means: keyboard back, mouse back, nothing else.",
  "13": "Who writes it? Not the agent, or it would be grading its own work. One owner does, before any work starts, and says what the job is worth. That's what makes it a unit of work.",
  "14": "Now check all four tries. Four times, the agent said done. Three times, the record agrees. That's three units finished, and you can count them, because you could check them.",
  "15": "So now there's a second meter. Fourteen cents went in, and out came three jobs: under five cents for each one really finished.",
  "16": "But a check is only as good as what somebody wrote. At first, the one on those bank jobs could fail an agent just for double-checking. Once it was repaired, the same work was graded again. One agent went from thirty-seven finished jobs in a hundred to forty-six.",
  "17": "And for some work, like advice, no record can say if it was any good. So counting this way is a proposal, not a proof. It comes from quirq, where a dollar's worth of checked work is called a quirq.",
  "18": "What counts the work AI finishes? A unit of work: one owner, one meaning of done, and a check that it's done.",
};
