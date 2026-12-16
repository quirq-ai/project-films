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
export const ACCEPT = [["disk", "disc"]]; // the same sound, spelled the other way

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "You ask an AI agent to add up your receipts. It writes a program, six lines long, and wants to run it. Nobody has read those lines. So where should it run?",
  "02": "Not on your computer. A program there can reach almost anything you can: files, mail, saved passwords.",
  "03": "Even a fenced corner shares one operating system with everything else, and one hole there lets the program out. So give it a computer of its own.",
  "04": "But nobody buys a computer for six lines of code, so this one is made of software. Perplexity's system for that is SPACE, and it calls each one a sandbox.",
  "06": "The agent asks, and a sandbox starts, with its own system, memory and disk. Ask it for your files, and there is no such folder.",
  "07": "All it knows of yours is what the agent sends: two receipts, for twelve and twenty. But the third receipt is out on the web.",
  "08": "And nothing leaves a sandbox by itself. Every message stops at a gateway, outside its wall. The gateway makes the call only if the address is allowed.",
  "09": "But the website wants your password, and this program could steal it. So the gateway can add it on the way out, and the program never sees it.",
  "10": "Eight comes back, which makes the total forty. It is kept in the sandbox's memory, not on its disk.",
  "12": "Then nobody calls, and an idle computer still uses up memory. So after six quiet hours SPACE saves this one's memory and disk to files, and the computer is gone.",
  "13": "The next day brings one more receipt, for two, and it is refused. With no computer there, a row in a database answers: asleep, wake it first.",
  "14": "So the agent wakes it up. A new computer starts, filled with the old memory, and the two is sent again. A fresh program would say two. This one says forty-two.",
  "15": "We tried it with a small software computer on a Mac, gone for half an hour. By its own clock, less than a hundredth of a second had passed.",
  "16": "The job is done, so the agent deletes the sandbox. The row goes first, the files about an hour later. All that lasts is what came out: forty-two.",
  "18": "But nobody ever did read those six lines. What if they had wanted out? Perplexity let twelve AI models try, with full control of the inside. None got through the wall.",
  "19": "The gateway was easier. With a few addresses allowed, seven of the twelve found a way round it. With none allowed, nobody did.",
  "20": "Perplexity fixed what they found, and new tries failed. But every address you allow is still a possible way out.",
  "21": "So where should code run when nobody trusts it? In a small computer made just for it. Little goes in, little gets out, and nothing is missed when it is gone.",
};
