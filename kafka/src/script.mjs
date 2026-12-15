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
  ["disk", "disc"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Kafka says it has your message. What did it just promise?",
  "02": "Kafka is where programs leave messages for other programs. So that answer ought to mean the message is saved on a disk. It doesn't.",
  "04": "Let's follow one message in. It goes on the end of a list, and gets the next number. This list is empty, so ours is number zero.",
  "05": "Kafka only ever adds at the end. Once a message has its number, it is never moved or changed. A list like that is called a log.",
  "06": "That list is a file. But when a program writes to a file, the computer keeps the new part in memory, and saves it to disk later.",
  "07": "Waiting for the disk is slow, so by default Kafka doesn't. In one test it said yes to over fifteen thousand messages, and told the disk to save that list just once.",
  "08": "If Kafka crashes, nothing is lost, because that memory belongs to the computer. But if the power fails, the newest messages can go with it.",
  "10": "So Kafka can keep the same list on several machines. Here, one takes the new messages, and two more copy them.",
  "11": "Each copy keeps asking for the next message, by number. Because the list only grows at the end, asking for number one means it already has number zero.",
  "12": "So asking is also a receipt. Once every copy that is keeping up has your message, Kafka says: I have it.",
  "13": "But then one slow copy holds everybody up. In a test, one of three froze, and no answer came for nine seconds, until Kafka dropped it.",
  "14": "You decide how many copies to keep, and the fewest that will do. With fewer than that, Kafka refuses new messages. If you never decide, both numbers are one.",
  "15": "So the promise is only as strong as those numbers. If every machine holding your message loses power together, it can be gone, even though Kafka said yes.",
  "17": "Kafka's answer also never said that anyone had read your message. The program that reads it comes later. It asks by number, just as the copies do, and has to remember its own place.",
  "18": "Suppose it reads your message and does the work, then crashes before it saves its place. It starts again from the old place, and does the work twice.",
  "19": "But a saved place is just another message, in another log. So if the result is a message too, Kafka can make both count, or neither. That's called exactly once.",
  "20": "That only works inside Kafka. In a test with twenty messages and a crash after seven, Kafka showed twenty results, but a plain file had twenty-seven.",
  "21": "So when Kafka says it has your message, it means enough machines are holding it in memory. Not that it's on a disk, and not that anyone has read it.",
};
