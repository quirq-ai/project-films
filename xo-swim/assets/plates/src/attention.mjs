// attention: ONE PERSON, MANY AGENTS. The idea xo-swim is built on (design-research/01-thesis.md:3,
// README.md:5): one person directs many agents across many projects, and the scarce thing is
// that person's attention. Four projects, three agents each, every line running to one
// person. Most lines are thin (work that only needs an agent stays quiet); a few are drawn in
// the accent (the asks that need the person). Illustrative: the counts are a drawing, not data.
//
//   node assets/plates/src/attention.mjs

import { W, H, line, circle, rect, path_, P, centreLine, dimLine, ticks, writing, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const ag = [], you = [], quiet = [], loud = [];

const CY = 470;
const YOU = { x: 1330, y: CY };

// ---------------------------------------------------------------- construction
con.push(centreLine(60, CY, W - 60, CY));
for (const x of [230, 560, YOU.x]) con.push(centreLine(x, 70, x, 850));
con.push(dimLine(80, 868, YOU.x, 868));
con.push(ticks(80, 840, YOU.x, 840, 50, 6, 5));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(circle(YOU.x, YOU.y, 170));
con.push(circle(YOU.x, YOU.y, 230));

// ---------------------------------------------------------------- projects (main) and their insides (det)
const agents = [];
for (let i = 0; i < 4; i++) {
  const y0 = 120 + i * 180;
  main.push(rect(80, y0, 300, 140, 14));
  main.push(path_(`M${P(80, y0 + 42)}L${P(380, y0 + 42)}`));
  det.push(writing(104, y0 + 72, 250, 3, 22, i + 2));
  lbl.push(mono(104, y0 + 30, `PROJECT ${"ABCD"[i]}`, { size: 18, ls: 3 }));
  for (let j = 0; j < 3; j++) {
    const ya = y0 + 30 + j * 40;
    agents.push({ x: 560, y: ya, i, j });
    // the project hands work to the agent
    ag.push(`<path pathLength="100" d="M${P(380, y0 + 70)}C${P(450, y0 + 70)} ${P(470, ya)} ${P(542, ya)}"/>`);
    ag.push(`<circle pathLength="100" cx="560" cy="${ya}" r="15"/>`);
    ag.push(`<circle pathLength="100" cx="560" cy="${ya}" r="5"/>`);
  }
}

// ---------------------------------------------------------------- every agent's line to the one person
// a few need the person (accent); the rest only need an agent (thin, quiet)
const LOUD = new Set(["0:0", "1:2", "3:1"]);
for (const a of agents) {
  const k = `${a.i}:${a.j}`;
  const ex = YOU.x - 120, ey = YOU.y + (a.y - CY) * 0.12;
  const d = `M${P(577, a.y)}C${P(860, a.y)} ${P(980, ey)} ${P(ex, ey)}`;
  if (LOUD.has(k)) loud.push(path_(d));
  else quiet.push(`<path pathLength="100" d="${d}"/>`);
}

// ---------------------------------------------------------------- the person
you.push(`<circle pathLength="100" cx="${YOU.x}" cy="${YOU.y - 38}" r="34"/>`);
you.push(`<path pathLength="100" d="M${P(YOU.x - 66, YOU.y + 66)}C${P(YOU.x - 58, YOU.y + 6)} ${P(YOU.x + 58, YOU.y + 6)} ${P(YOU.x + 66, YOU.y + 66)}"/>`);
you.push(`<path pathLength="100" d="M${P(YOU.x - 80, YOU.y + 68)}L${P(YOU.x + 80, YOU.y + 68)}"/>`);

// ---------------------------------------------------------------- the accent: attention
acc.push(circle(YOU.x, YOU.y + 4, 118));
acc.push(...loud);

// ---------------------------------------------------------------- labels
const agentText = [mono(560, 96, "AGENTS AT WORK", { anchor: "middle", size: 20, ls: 4 })];
const youText = [mono(YOU.x, YOU.y + 192, "ONE PERSON", { anchor: "middle", size: 22, ls: 5 })];
const quietText = [note(830, 820, "most work only needs an agent: it stays quiet", { anchor: "middle", size: 26 })];
const loudText = [
  mono(YOU.x, YOU.y - 150, "ATTENTION", { anchor: "middle", size: 22, ls: 6 }),
  note(920, 200, "a few need you", { anchor: "middle", size: 28 }),
];

writePlate("attention", "One person, many agents: attention is the scarce thing", { con, main, det, acc, lbl });
appendKeyed("attention", {
  ag: { w: 2.2, items: [...ag, ...agentText] },
  quiet: { w: 1.3, items: [...quiet, ...quietText] },
  you: { w: 2.8, items: [...you, ...youText] },
  att: { w: 1, items: loudText },
});
