// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  ["it read back", "it red back"], // what the pilot has done, not what he will do
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  ["JSON", "J son"], // said "jay-son"
  ["JSON", "Jason"],
  ["TOML", "Tamil"], // said "tom-ull", the right way, as in line 13, where it is heard as TOML
  ["hear", "here"], // the same sound
  ["2005", "2 thousand 5"], // said "two thousand five"
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  "01": "This line tells a small airport where its planes go: Denmark, Norway, Sweden. You wrote NO, for Norway. So why does the board say false?",
  "02": "Because a settings file has two readers: you, and a part of the program called the parser. It writes down what it hears, and the board only sees its notes.",
  "04": "This format, called YAML, is easy on the eyes: words don't need quote marks. So the parser has to guess. Is this a word, a number, or a yes or no?",
  "05": "It goes by spelling. It has a list of ways to say yes and no, and NO is on it. And a program's word for no is false.",
  "06": "That list is from 2005. Four years later, it was cut to true and false, and NO became an ordinary word. But the old list never went away.",
  "07": "We gave this file to ten programs. Seven heard Norway, two heard false, and one heard both: it has two parsers inside. Not one gave a warning. So what your file says depends on who's listening.",
  "09": "So put NO in quote marks, and all ten hear Norway. But you'd have to remember. A stricter format, called JSON, won't let you forget: leave them out, and the parser stops.",
  "10": "But JSON asks for quote marks around words, not numbers. The next line is the account where the airport gets paid: seventeen digits, ending in seven.",
  "11": "The airport's website reads this file too. There, numbers this big only come in twos: there's a six and an eight, but no seven. So the seven becomes an eight: a different account. JSON allows that, and nothing warns you.",
  "13": "So try TOML, a format made for settings. Here, a number that won't fit must be an error, so the account goes in quote marks too. At last, every parser we tried hears the same file.",
  "14": "Then the snow comes. You close the airport, with one line at the bottom. And the planes keep leaving.",
  "15": "In TOML, a line belongs to the last heading above it, and that was the cafe. So the cafe is closed.",
  "16": "Every parser agrees, and every parser is right. This time, the reader who misheard is you.",
  "17": "So no format can close the gap, because one of the two readers is always you. But the program can refuse what it doesn't expect: false isn't a country, and the cafe has no setting called closed.",
  "18": "It can't catch everything: an account ending in eight is still an account. So do what control towers do when they give a pilot a number. Have it read back.",
  "19": "You wrote NO, and the board said false, because a settings file has two readers, and they don't always hear the same thing. So before you trust the file, ask the parser what it heard.",
};
