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
  // said "tom-ull", the right way; the transcriber doesn't know the name
  ["TOML", "Tamil"],
  ["TOML", "tomal"],
  ["TOML", "tomil"],
  // the same sound: line 14 says "write nonsense"
  ["write", "right"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

export const LINES = {
  // the open
  "01": "You write a setting in a file, and run the program. All done, it says. But nothing has changed. Why?",
  "02": "Say you want short lines of code: at most forty characters. You write that in a format called TOML, for a program called Black, which tidies your code. Let's follow that forty.",
  // I, The tree
  "04": "In TOML, a heading in brackets makes a branch. A name, an equal sign and a value make one fruit on it.",
  "05": "So there's only one way to read your text: as a tree. This branch is for tools. This one is meant for Black. And your forty hangs at the end.",
  "06": "TOML even knows that's a number, and as far as it can tell, nothing is wrong. But its work ends here. A tree can't hand out its own fruit.",
  // II, The asking
  "08": "So the program has to come and ask, name by name. First for its own branch, then for each setting. Black never looks around to see what else is there.",
  "09": "We wrote down its questions. Is there a branch for tools? Yes. Is there one for Black? No. Look at the heading again: B, A, L, C, K. Two letters have changed places.",
  "10": "So nobody asked for your forty. Black used its own number, the default: eighty-eight. Your long line is only eighty-five, so it really was all done.",
  "11": "Couldn't it have said something? When a value is wrong, it stops. When a name is wrong, it warns you. But it only checks its own branch.",
  "12": "And this one might be somebody else's, because the tree is shared. We ran nine more programs that read the same file, and each one left it alone, without a word.",
  // III, Banana
  "14": "So silence tells you nothing. But there's a simple way to find out if anyone is asking: write nonsense. Instead of forty, banana, in quote marks. TOML doesn't mind. And Black says: all done.",
  "15": "So nobody is asking. Look one step back, at the heading. Put the two letters right, and run it again. Banana, it says, is not a number. Good. A complaint means somebody asked.",
  // the close
  "16": "So give it the forty back. It asks, it checks, and your long line folds: seven days, one under the other.",
  "17": "But banana can't tell you why nobody asked. It may be a wrong letter, or the wrong file: Black never opens the one you keep at home if your project has its own.",
  "18": "So why did nothing change? Because a settings file gives no orders. It waits to be asked. TOML makes your answer clear. It can't make anyone ask.",
};
