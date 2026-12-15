// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["we.trade", "we trade"],
  ["TradeLens", "Trade Lens"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["grower's", "growers"], // sounds the same
  ["Maersk", "mersk"], // said right, spelled by ear
  ["TradeLens", "trade lens"], // the respelling, heard as two words
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "How do companies that don't trust each other keep one record? Here are three, and a container of coffee about to change hands.",
  "02": "If the grower kept the record, the others would have to believe whatever it wrote. So the software, Hyperledger Fabric, gives each company a full copy, called a ledger.",
  "03": "But copies only stay the same if everyone agrees which changes count. So they settle one rule first: two of three must sign.",
  // I, Signed
  "05": "The grower sells the container to the roaster. That starts as a question to both companies: would you accept this sale?",
  "06": "Each runs the same small program on its own copy: is the container the grower's to sell? It is, so each signs. Nothing is written yet.",
  "07": "So the grower can sell the same container to the importer, with two signatures too. Somebody has to say which came first.",
  "08": "That's a separate service. It can't approve a sale. It only puts sales in order, packs them into blocks, and sends everyone the same ones.",
  "09": "Each company checks that list for itself: two signatures, and not already sold. The first sale counts. The second is kept, marked invalid. Three copies, one answer.",
  // II, Seen
  "11": "But what everyone checks, everyone sees. So by default all three companies, and the service in the middle, hold the whole sale, price included.",
  "12": "The importer shouldn't know what the roaster paid. So the price can go straight from grower to roaster, and the record gets only its fingerprint, called a hash.",
  "13": "You can't run a hash backwards. But the importer can guess, price by price, until one matches. That took one laptop four seconds. In a test on Fabric, ten digits took under four minutes.",
  "14": "The fix is to mix in a long random number, called salt. Now even the right price doesn't match. But Fabric won't add it. The companies have to.",
  // III, Agreed
  "16": "The rule is up to them too. It sits in the record, beside the member list. Changing either one takes two signatures.",
  "17": "So the importer alone can't add a fourth company, or even take its own name off. But the other two can vote it out.",
  "18": "Two can also cheat. A signature says who signed, not what they ran. If the roaster and importer alter the program, they can sign the container away, and the grower's own copy accepts it.",
  "19": "So everything hangs on that rule. The software is the quick part: a test network, from nothing, recorded its first transaction in thirty-one seconds.",
  // the close
  "20": "Agreeing is the hard part: who signs, who pays, who joins. we.trade closed when it couldn't agree with its owners on funding. TradeLens had a viable platform, Maersk said, but never got the full industry collaboration it needed.",
  "21": "So how do companies that don't trust each other keep one record? They agree on who must sign. The ledger is the easy part.",
};
