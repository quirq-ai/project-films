// Every real word on the screens, copied from the lab (lab/out.txt and lab/screens/0.177.4/, 16 Dec
// 2026, Codex 0.177.4). The scenes take their text from here and never type it again.

export const V = "0.177.4";
export const RUN = `CODEX ${V} · LOCAL RUN · A STAND-IN MODEL`;

/** The window, line by line. Three kinds of lines are left out and marked "...": the one about
 *  permissions, "Worked for <1s" and the status line under the box. */
export const WIN = {
  name: `OpenAI Codex (v${V})`,
  dir: "~/lake",
  ask1: "Write a packing list for the lake: towel, hat, water.",
  say1: "Done. The packing list is in bag.txt.",
  ask2: "Move it an hour later.",
  say2: "Done. Breakfast 9:00, swim 11:00, lunch 1:00.",
  empty: "Ask Codex to do anything",
  foot: "← for agents · ? for shortcuts",
  esc1: "esc again to edit previous message",
  esc2: ["Browsing transcript · ... · ", "↵ rewind", " · esc back"],
  back: ["Conversation reverted to this point.", "File changes are unchanged."],
};

/** plan.txt: its three lines, and the hours they go through. */
export const PLAN = ["breakfast", "swim", "lunch"];
export const FRIENDS = ["Mia", "Tom", "Jo", "Sam", "Lea"];
export const BAG = ["towel", "hat", "water"];

/** The notes (items) in the record. k: you typed it, Codex said it, it looked, it changed a file,
 *  it ran a command. Story A is the day as it went; story B is the same day, run again. */
export const NOTES = {
  1: { k: "you", t: WIN.ask1 },
  2: { k: "chg", file: "bag.txt", add: BAG },
  3: { k: "say", t: WIN.say1 },
  4: { k: "you", t: WIN.ask2 },
  5: { k: "look", cmd: "cat plan.txt", got: ["8:00", "10:00", "12:00"] },
  6: { k: "chg", file: "plan.txt", was: ["8:00", "10:00", "12:00"], now: ["9:00", "11:00", "1:00"] },
  7: { k: "say", t: WIN.say2 },
  8: { k: "you", t: "Move lunch an hour later." },
  9: { k: "look", cmd: "cat plan.txt", got: ["9:00", "11:00", "1:00"] },
  10: { k: "chg", file: "plan.txt", what: "lunch", was: ["1:00"], now: ["2:00"] },
  11: { k: "say", t: "Done. Breakfast 9:00, swim 11:00, lunch 2:00." },
  12: { k: "you", t: "Put the old times back." },
  13: { k: "look", cmd: "cat plan.txt", got: ["9:00", "11:00", "2:00"] },
  14: { k: "chg", file: "plan.txt", what: "lunch", was: ["2:00"], now: ["1:00"] },
  15: { k: "say", t: "Done. Breakfast 9:00, swim 11:00, lunch 1:00." },
};
export const AGAIN = {
  8: { k: "you", t: "I meant only lunch. Put the others back." },
  9: { k: "look", cmd: "cat plan.txt", got: ["9:00", "11:00", "1:00"] },
  10: { k: "chg", file: "plan.txt", was: ["9:00", "11:00"], now: ["8:00", "10:00"] },
  11: { k: "say", t: "Done. Breakfast 8:00, swim 10:00, lunch 1:00." },
  12: { k: "you", t: "Delete friends.txt." },
  13: { k: "run", cmd: "rm friends.txt" },
  14: { k: "say", t: "Done. friends.txt is gone." },
};

/** The two files of the record, before and after the message was taken back. */
export const OLD = { lines: 39, bytes: "57,256", print: "02ef03e6eb77", upTo: 20 };
/** The new file's first line, cut with "...". */
export const FIRST = ['"history_base": {', '"thread_id": "01a27d68..."', '"end_ordinal_exclusive": 20'];
