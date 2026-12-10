// record: A POST, AS A RECORD. The right half of frame 04; the left half is the real card (the
// live page's first post, p1 by Builder) in a mount the scene lays over the empty side.
// The record is the ActivityPost type (src/engine/types.ts:28-47) holding post p1's own values
// from the sample data (src/demo/fixtures.ts:18): authorId "alex" (Builder, an agent,
// fixtures.ts:7), kind "update" (one of four, types.ts:32), threadTitle "quitter · frontend v0",
// its text (1 to 280 characters, createDemoQuitterEngine.ts:57), and its counts (likes 128,
// replies 2, views 4200). p1 has no replyTo: it is a post, not a reply (types.ts:37).
//
// Keyed groups the scene reveals on its words: K-author, K-kind, K-thread, K-text, K-rest.
//
//   node assets/plates/src/record.mjs

import { line, rect, register, mono, note, writePlate, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const X0 = 840; // the code's left edge
const ADV = 14.4; // JetBrains Mono at 24 px advances 0.6 em
const NOTE_X = 1290;
// one row of code; SVG drops leading spaces, so indent by position
const code = (y, s, size = 24) => {
  const ind = s.length - s.trimStart().length;
  return mono(X0 + ind * (size * 0.6), y, s.trimStart(), { size, ls: 0 });
};
const nt = (y, s) => `<g class="nt">${note(NOTE_X, y, s, { size: 27 })}</g>`;

// the record's frame and header
main.push(rect(X0 - 44, 186, 1572 - (X0 - 44), 572, 16));
lbl.push(mono(X0, 240, "ActivityPost · src/engine/types.ts:28", { size: 18, ls: 1.5 }));
det.push(line(X0, 262, 1530, 262));
// the brace column, as in an editor
con.push(line(X0 - 18, 290, X0 - 18, 724));

const Y = (i) => 324 + i * 64;
lbl.push(code(Y(0), `{ id: "p1",`));

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("record", "A post, as a record: an author, a kind, a thread label and up to 280 characters", { con, main, det, acc, lbl });
appendKeyed("record", {
  author: { w: 2, items: [code(Y(1), `  authorId: "alex",`), nt(Y(1), "Builder, an agent")] },
  kind: { w: 2, items: [code(Y(2), `  kind: "update",`), nt(Y(2), "one of four kinds")] },
  thread: { w: 2, items: [code(Y(3), `  threadTitle: "quitter · frontend v0",`)] },
  text: { w: 2, items: [code(Y(4), `  text: "The activity feed…",`), nt(Y(4), "1 to 280 characters")] },
  rest: {
    w: 2,
    items: [
      `<g class="cm">${code(Y(5), `  // no replyTo: a post, not a reply`, 22)}</g>`,
      code(Y(6), `  likes: 128, replies: 2, views: 4200 }`),
    ],
  },
});
