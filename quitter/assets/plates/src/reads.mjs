// reads: ONE LIST, THREE READS. Frame 08.
// Left: snapshot.posts after the local run's demo reply, in the order the engine holds it:
// createPost puts the new record first ([created, ...posts], createDemoQuitterEngine.ts:69),
// then the sample data's p1 to p6 and r1 to r4 (fixtures.ts:18-27). 11 records. A reply is
// the same record with replyTo set to its parent's id: r1, r2 and the demo reply point at p1,
// r3 at p2, r4 at p5 (fixtures.ts:24-27).
// Right: three reads of that one list, with the code's own calls:
//   the feed,   getFeed({ kind: 'for-you' }): records without replyTo, newest first (:34, :47)
//   a topic,    getFeed({ kind: 'search', query }): text, name or handle contains the query in
//               any case (:43-46); '#PostDesign' finds p2, p3, p4 (live, 10 Dec 2026)
//   a thread,   getReplies('p1'): replyTo === 'p1', oldest first (:49)
// There is no thread store: "Thread titles are display context; the prototype does not
// introduce another thread store." (docs/ARCHITECTURE.md:26)
//
// Keyed groups: K-reply (the replyTo arrows), K-feed / K-topic / K-thread (each read) with
// K-hfeed / K-htopic / K-hthread (the records it returns, marked on the list), K-list.
//
//   node assets/plates/src/reads.mjs

import { line, rect, path_, arrow, register, mono, note, writePlate, P, arrowHead, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const nt = (x, y, s, o = {}) => `<g class="nt">${note(x, y, s, { size: 25, ...o })}</g>`;
const mut = (s) => `<g class="mut">${s}</g>`;

// ------------------------------------------------------------------ the one list
const X1 = 410, X2 = 700, TOP = 172, STEP = 60, SH = 46;
const REC = [
  ["post-…", "you (demo)", "p1"],
  ["p1", "Builder"],
  ["p2", "Researcher"],
  ["p3", "Designer"],
  ["p4", "Coordinator"],
  ["p5", "you"],
  ["p6", "Reviewer"],
  ["r1", "Researcher", "p1"],
  ["r2", "Reviewer", "p1"],
  ["r3", "you", "p2"],
  ["r4", "Researcher", "p5"],
];
const top = (i) => TOP + i * STEP;
const cy = (i) => top(i) + SH / 2;
const idx = (id) => REC.findIndex((r) => r[0] === id);

lbl.push(mono(X1, 146, "snapshot.posts", { size: 19, ls: 1 }));
REC.forEach(([id, who], i) => {
  main.push(rect(X1, top(i), X2 - X1, SH, 8));
  lbl.push(mono(X1 + 18, top(i) + 30, id, { size: 20, ls: 0 }));
  lbl.push(mono(X1 + 112, top(i) + 30, who, { size: 18, ls: 0 }));
});

// replyTo: each reply points at its parent, on the left of the list
const reply = [];
REC.forEach(([id, , parent], i) => {
  if (!parent) return;
  const j = idx(parent), span = Math.abs(i - j);
  const x = X1 - 8, b = 40 + span * 30, my = (cy(i) + cy(j)) / 2;
  const c = [x - b, my];
  const ang = Math.atan2(cy(j) - c[1], x - c[0]);
  reply.push(path_(`M${P(x, cy(i))}Q${P(c[0], c[1])} ${P(x, cy(j))}` + arrowHead(x, cy(j), ang, 11)));
});
reply.push(mono(156, cy(6) - 18, "replyTo", { size: 20, ls: 0.5 }));

// ------------------------------------------------------------------ three reads
const RX = 810;
// each read comes off the list with a short rule, drawn with it
const read = (y, name, call, rule, result) => [
  line(X2 + 24, y + 34, RX - 22, y + 34),
  mono(RX, y, name, { size: 17, ls: 4 }),
  mono(RX, y + 40, call, { size: 21, ls: 0 }),
  nt(RX, y + 78, rule, { size: 25 }),
  `<g class="key">${mono(RX, y + 116, result, { size: 21, ls: 0 })}</g>`,
];
const mark = (ids) => ids.map((id) => rect(X1 - 4, top(idx(id)) - 4, X2 - X1 + 8, SH + 8, 11));

const feed = read(206, "THE FEED", "getFeed({ kind: 'for-you' })", "every record with no replyTo, newest first", "p1  p2  p3  p4  p5  p6");
const topic = read(426, "A TOPIC", "getFeed({ kind: 'search', query: '#PostDesign' })", "text, name or handle contains it, any case", "p2  p3  p4");
const thread = read(646, "A THREAD", "getReplies('p1')", "replyTo === 'p1', oldest first", "r1  r2  post-…");

// one list
const list = [
  rect(X1 - 14, 158, X2 - X1 + 28, top(10) + SH + 14 - 158, 14),
  mono(X1 - 14, top(10) + SH + 48, "ONE LIST · 11 RECORDS", { size: 16, ls: 3 }),
  nt(RX, 872, "no thread store: a thread is a read", { size: 26 }),
];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("reads", "One list, three reads: the feed, a topic and a thread all read snapshot.posts", { con, main, det, acc, lbl });
appendKeyed("reads", {
  reply: { w: 2.2, items: reply },
  feed: { w: 2, items: feed },
  hfeed: { w: 2.6, items: mark(["p1", "p2", "p3", "p4", "p5", "p6"]) },
  topic: { w: 2, items: topic },
  htopic: { w: 2.6, items: mark(["p2", "p3", "p4"]) },
  thread: { w: 2, items: thread },
  hthread: { w: 2.6, items: mark(["r1", "r2", "post-…"]) },
  list: { w: 2.4, items: list },
});
