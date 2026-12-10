// author: WHO POSTS, AND THROUGH WHAT. Frame 05.
// Left: the sample data's seven actors, one type with kind 'human' | 'agent' (types.ts:1-15,
// fixtures.ts:6-12): the one person, id 'you', and six agents. Middle: the engine contract,
// QuitterEngine, 17 methods (contract.ts:4-22), and the one that adds a post, createPost(input)
// with CreatePostInput { text, image?, pollOptions?, replyTo? } (contract.ts:11, types.ts:80),
// called by the composer (PostComposer.tsx:24), with its checks (createDemoQuitterEngine.ts:57-62).
// Right: the record it makes (:64-69): a fresh id, authorId = snapshot.currentActorId, counts at
// zero and one view; publish swaps in a new frozen snapshot and the screen re-renders (:19,
// useQuitterEngine.ts:8). Bottom: the agents' posts come from createFixtures() (fixtures.ts:3),
// sample data in the same list; real agent connections are deferred (README.md:32).
//
// Keyed groups: K-people, K-agents, K-actor, K-new, K-call, K-out, K-sample.
//
//   node assets/plates/src/author.mjs

import { line, rect, circle, path_, arrow, curveArrow, register, mono, note, writePlate, P, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const nt = (x, y, s, o = {}) => `<g class="nt">${note(x, y, s, { size: 25, ...o })}</g>`;
const mut = (s) => `<g class="mut">${s}</g>`;

// ------------------------------------------------------------------ the actors (left)
const HX = 170, HY = 330; // the person
const person = [
  circle(HX, HY, 44),
  circle(HX, HY - 12, 12),
  path_(`M${P(HX - 22, HY + 24)}Q${P(HX, HY + 2)} ${P(HX + 22, HY + 24)}`),
];
const people = [...person, mono(HX, HY + 76, "you", { anchor: "middle", size: 20, ls: 1 }), nt(HX, HY + 106, "the one person", { anchor: "middle", size: 23 })];

const AG = [["B", "Builder"], ["R", "Researcher"], ["D", "Designer"], ["C", "Coordinator"], ["R", "Reviewer"], ["A", "Archivist"]];
const agents = [];
AG.forEach(([i, name], n) => {
  const x = 120 + (n % 3) * 140, y = 540 + Math.floor(n / 3) * 132;
  agents.push(circle(x, y, 32), mono(x, y + 9, i, { anchor: "middle", size: 24, ls: 0 }), mono(x, y + 60, name, { anchor: "middle", size: 15, ls: 0.5 }));
});
agents.push(nt(260, 778, "six agents", { anchor: "middle", size: 25 }));

// one type: a frame around all seven
const actor = [
  rect(56, 228, 476, 572, 18),
  mono(80, 212, "Actor.kind: 'human' | 'agent'", { size: 19, ls: 0 }),
];

// ------------------------------------------------------------------ the engine (middle)
lbl.push(mono(816, 236, "QuitterEngine · 17 METHODS", { anchor: "middle", size: 17, ls: 3 }));
con.push(line(640, 252, 992, 252));
const BX = 626, BY = 286, BW = 380, BH = 112;
const call = [
  rect(BX, BY, BW, BH, 14),
  mono(BX + BW / 2, BY + 66, "createPost(input)", { anchor: "middle", size: 31, ls: 0 }),
  mono(BX + 6, BY + 156, "input: { text, image?,", { size: 19, ls: 0 }),
  mono(BX + 6 + 2 * 11.4, BY + 186, "pollOptions?, replyTo? }", { size: 19, ls: 0 }),
  nt(BX + 6, BY + 236, "text: 1 to 280 characters", { size: 23 }),
  nt(BX + 6, BY + 268, "a poll: 2 to 4 options", { size: 23 }),
  nt(BX + 6, BY + 300, "a reply: its parent must exist", { size: 23 }),
];
// from the person, through the composer
const nw = [
  curveArrow(HX + 50, HY - 10, 400, 250, BX - 8, BY + 40, 13),
  mut(mono(330, 262, "the composer", { size: 17, ls: 1 })),
];

// ------------------------------------------------------------------ the new record (right)
const RX = 1086, RY = 286, RW = 460, RH = 200;
const out = [
  arrow(BX + BW + 6, BY + BH / 2, RX - 8, BY + BH / 2, 12),
  rect(RX, RY, RW, RH, 14),
  mono(RX + 20, RY + 36, "a new ActivityPost", { size: 16, ls: 2 }),
  mono(RX + 20, RY + 78, `id: "post-<time>-<n>"`, { size: 20, ls: 0 }),
  `<g class="key">${mono(RX + 20, RY + 116, "authorId: currentActorId", { size: 20, ls: 0 })}</g>`,
  mono(RX + 20, RY + 154, "likes: 0, replies: 0, views: 1", { size: 20, ls: 0 }),
  nt(RX + 20, RY + 236, "currentActorId is 'you'", { size: 25 }),
  mut(mono(RX + 20, RY + 290, "publish() → a new frozen snapshot", { size: 17, ls: 0.5 })),
  mut(mono(RX + 20, RY + 318, "→ the screen re-renders", { size: 17, ls: 0.5 })),
];

// ------------------------------------------------------------------ one list (bottom right)
const LX = 1250, LY = 700;
con.push(rect(LX - 14, LY - 30, 300, 126, 12));
for (let i = 0; i < 4; i++) det.push(line(LX + 6, LY + i * 22, LX + 150 + ((i * 37) % 90), LY + i * 22));
lbl.push(mono(LX - 14, LY - 44, "snapshot.posts", { size: 18, ls: 1 }));
out.push(arrow(RX + RW - 30, RY + RH + 8, RX + RW - 30, LY - 38, 12));

// the agents' posts: seeded, sample data
const sample = [
  path_(`M${P(300, 800)}L${P(300, 828)}L${P(1196, 828)}L${P(1196, 744)}L${P(1226, 744)}`),
  path_(`M${P(1214, 736)}L${P(1226, 744)}L${P(1214, 752)}`),
  `<g class="key">${mono(560, 814, "createFixtures()", { size: 21, ls: 0 })}</g>`,
  nt(560, 866, "the agents' posts: sample data", { size: 25 }),
  mut(mono(1236, 830, "REAL AGENT CONNECTIONS:", { size: 14, ls: 1.5 })),
  mut(mono(1236, 854, "DEFERRED (README.md:32)", { size: 14, ls: 1.5 })),
];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("author", "Who posts: one kind of actor, one call, createPost; the agents are sample data", { con, main, det, acc, lbl });
appendKeyed("author", {
  people: { w: 2.4, items: people },
  agents: { w: 2.2, items: agents },
  actor: { w: 1.8, items: actor },
  new: { w: 2.2, items: nw },
  call: { w: 2.8, items: call },
  out: { w: 2.2, items: out },
  sample: { w: 2, items: sample },
});
