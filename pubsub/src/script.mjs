// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["Redis", "Red-iss"], // plain "Redis" was heard as "Riddy's"
  ["Postgres", "Post-gress"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["NATS", "gnats"], // homophones
  ["neighbours", "neighbors"], // the transcriber spells the American way
  ["neighbour", "neighbor"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "One message, many listeners. What happens when one of them is slow?",
  "02": "A shop sells a kettle, and says so once, to a server in the middle. The server passes a copy to every program that asked to hear about sales. The shop publishes, the programs subscribe.",
  "03": "One emails the receipt. One gets the box packed. The third writes the daily report, and today it has stopped reading.",
  "04": "Sales keep coming, so its copies pile up in the middle. Who holds that pile, and who pays when it's full?",
  "06": "Say the middle is Redis. It keeps a pile in memory for each listener. At thirty-two megabytes, it cuts the slow one off, and its pile is thrown away.",
  "07": "When we tried it, that was thirty-two thousand sales, the kettle among them. And for each one, Redis had told the shop it went to all three.",
  "08": "Put NATS in the middle, and it slows the shop instead. Once the pile is three-quarters full, every new sale has to wait.",
  "09": "In one test, one stuck listener made the shop twenty times slower. After ten seconds, NATS cut the listener off anyway.",
  "10": "Postgres cuts nobody off. All its listeners share one pile, up to eight gigabytes, and a message stays until the slowest has read it.",
  "11": "With the report stuck, we filled the pile. The next sale was a lamp. Here, saving a sale and announcing it are one step, so Postgres refused to save it.",
  "12": "It refused everyone on that server with news to announce. So each time, the bill just moved: to the report, to the shop, to everyone. What if the pile were the plan?",
  "14": "Add one more listener, whose only job is to write every message down, once, in order. That's a log, and Redis and NATS both have one.",
  "15": "Now each listener needs a bookmark, not a pile. The report isn't cut off, just a long way behind, and the kettle is still there.",
  "16": "But say the report takes the kettle and goes quiet. Is it slow, or has it crashed? From the middle, they look the same.",
  "17": "So Google's service only lends a message. If no one says done in time, it goes out again. Nothing is lost, but a slow report may count the kettle twice.",
  "18": "Even a planned pile has an end. Google keeps an unread message for seven days, unless you ask for longer. After the first day, it charges rent.",
  "20": "So far, the middle has held the pile. Some networks have no middle. Each computer tells a few neighbours, and they tell theirs, like gossip.",
  "21": "For a slow neighbour, each one keeps a small pile, then drops the rest. Fine for a live score, not for a sale.",
  "22": "So when one of them is slow, somebody has to hold the messages, and somebody has to pay. Choose who, before the pile does.",
};
