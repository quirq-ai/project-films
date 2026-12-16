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
export const ACCEPT = [];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "Leave one bracket out of a program, and it won't run. This web page sells a kettle. It has five mistakes in it, and it opens.",
  "02": "So why does a broken web page still open? Because the browser has a rule for every mistake, and a ready answer for every gap.",
  "04": "First, the mistakes. A browser can be strict. Mark this same file as strict, and instead of a kettle, you get an error at line four.",
  "05": "But then readers pay for the writer's mistake. And in a test of over six hundred thousand pages, more than nine in ten had one.",
  "06": "So the people who make browsers wrote a rule book for HTML, the language of web pages. It says what to do with any page, right or wrong.",
  "07": "The rules work on tags, the words in angle brackets. A tag opens a box or closes one, and boxes sit inside boxes.",
  "08": "Our heading is closed by the wrong tag. There's a rule for that: any heading's closing tag will do.",
  "09": "On the next line, bold and italic cross. Boxes can't cross, so the rule cuts the italic in two: one piece inside the bold, one after it.",
  "10": "The big browsers all follow this book. To test that, we broke the page again, at random, ten thousand ways.",
  "11": "Three browsers opened every copy. And all three built exactly the same boxes, every time.",
  "13": "Next, the gaps. The page never says how its heading should look, so Chrome fills in nearly five hundred settings. Each ready answer is called a default.",
  "14": "A file stores its letters as numbers from a list. This page never says which list, so the browser takes an old one, and the euro sign turns into nonsense.",
  "15": "A word the browser doesn't know gets a default too. Email is misspelled here, so this is a plain text field, and it takes anything.",
  "16": "The last line says the kettle is sold out. Hidden is set to false, so you'd expect to see it.",
  "17": "But false isn't a word the browser knows here. And for a word it doesn't know, the default is hidden.",
  "19": "Now the catch. The page opened with a garbled price, an email field that takes anything, and no word that the kettle is sold out.",
  "20": "Nothing on the page tells you. Ask Firefox to show the file, and it marks two of the five mistakes in red.",
  "21": "The two in red did no harm. The three that did harm aren't marked, because a default doesn't count as a mistake.",
  "22": "But the same book has rules for writers too. By those, all five are wrong, and a free checker will tell you so.",
  "23": "Why does a broken web page still open? Because to a browser, it isn't broken. There's always a rule, and always a default. It will always open. That doesn't mean it's right.",
};
