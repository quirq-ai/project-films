// tests: THREE TESTS. Frame 05. The three loads every run goes through (src/app.js:764-766),
// with the requests each has sent across all 11 runs (tools/tests.mjs, 10 Dec 2026):
//   1 Many users: ShareGPT chats, 1 to 2,048 people at once, doubling; 98,832 requests
//   2 Longer prompts: one user, 1K to 1M tokens (or the model's limit); 165 requests
//   3 Long documents: 32,768-token prompts, 1 to 256 users; 8,996 requests
//
// Scene-owned groups: X-t1, X-t2, X-t3 (each test's diagram, drawn on its words) and
// X-n1, X-n2, X-n3 (each test's request count).
//
//   node assets/plates/src/tests.mjs

import { W, H, line, rect, path_, P, hatch, ticks, mono, note, display, file, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const t1 = [], t2 = [], t3 = [], n1 = [], n2 = [], n3 = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

const PANEL = { y: 140, w: 488, h: 560 };
const X0 = [28, 556, 1084];
const HEAD = [["1", "MANY USERS"], ["2", "LONGER PROMPTS"], ["3", "LONG DOCUMENTS"]];
X0.forEach((x, i) => {
  main.push(rect(x, PANEL.y, PANEL.w, PANEL.h, 12));
  main.push(line(x, PANEL.y + 64, x + PANEL.w, PANEL.y + 64));
  lbl.push(display(x + 24, PANEL.y + 46, HEAD[i][0], { size: 40 }));
  lbl.push(mono(x + 64, PANEL.y + 41, HEAD[i][1], { size: 20, ls: 4 }));
  main.push(line(x + 24, PANEL.y + 432, x + PANEL.w - 24, PANEL.y + 432));
  lbl.push(mono(x + 24, PANEL.y + 536, "REQUESTS, ALL 11 RUNS", { size: 14, ls: 2.5 }));
});

// ---------------------------------------------------------------- 1 · many users
{
  const x = X0[0], base = PANEL.y + 330, left = x + 36, step = 35;
  con.push(line(left - 6, base, left + 12 * step, base));
  t1.push(note(x + 24, PANEL.y + 104, "ShareGPT chats, about 260 tokens in,", { size: 22 }));
  t1.push(note(x + 24, PANEL.y + 132, "200 out; 3 requests a user, at least 24", { size: 22 }));
  for (let i = 0; i < 12; i++) {
    const h = 18 + i * 13, bx = left + i * step;
    t1.push(rect(bx, base - h, step - 9, h, 2));
    if (i >= 8) t1.push(hatch(bx + 3, base - h + 3, step - 15, h - 6, 6, -45));
  }
  [[0, "1"], [4, "16"], [8, "256"], [11, "2,048"]].forEach(([i, s]) => t1.push(mono(left + i * step + (step - 9) / 2, base + 26, s, { anchor: "middle", size: 15, ls: 0.5 })));
  t1.push(mono(x + 24, base + 62, "USERS AT ONCE, DOUBLING", { size: 14, ls: 2.5 }));
  n1.push(display(x + 24, PANEL.y + 506, "98,832", { size: 64 }));
}

// ---------------------------------------------------------------- 2 · longer prompts
{
  const x = X0[1], left = x + 96, full = 340;
  const ROWS = [["1K", 10], ["8K", 13], ["32K", 15], ["131K", 17], ["262K", 18], ["524K", 19], ["1M", 20]];
  t2.push(note(x + 24, PANEL.y + 104, "one user, one prompt at a time,", { size: 22 }));
  t2.push(note(x + 24, PANEL.y + 132, "256 tokens written each", { size: 22 }));
  con.push(line(left, PANEL.y + 160, left, PANEL.y + 160 + ROWS.length * 34));
  ROWS.forEach(([s, l2], i) => {
    const y = PANEL.y + 168 + i * 34, w = ((l2 - 8) / 12) * full;
    t2.push(mono(left - 14, y + 17, s, { anchor: "end", size: 16, ls: 0.5 }));
    t2.push(rect(left, y + 2, w, 20, 2));
    if (i === ROWS.length - 1) t2.push(hatch(left + 3, y + 5, w - 6, 14, 6, -45));
  });
  t2.push(mono(x + 24, PANEL.y + 422, "TOKENS, OR UP TO THE MODEL'S LIMIT", { size: 13, ls: 1.5 }));
  n2.push(display(x + 24, PANEL.y + 506, "165", { size: 64 }));
}

// ---------------------------------------------------------------- 3 · long documents
{
  const x = X0[2], base = PANEL.y + 330;
  t3.push(note(x + 24, PANEL.y + 104, "32,768-token documents,", { size: 22 }));
  t3.push(note(x + 24, PANEL.y + 132, "512 tokens written each", { size: 22 }));
  const USERS = ["1", "4", "16", "64", "256"];
  USERS.forEach((u, i) => {
    const cx = x + 64 + i * 88;
    for (let j = 0; j <= i; j++) t3.push(file(cx - 13, base - 40 - j * 37, 28, 34));
    t3.push(mono(cx + 2, base + 26, u, { anchor: "middle", size: 15, ls: 0.5 }));
  });
  con.push(line(x + 30, base, x + PANEL.w - 30, base));
  t3.push(mono(x + 24, base + 62, "USERS AT ONCE", { size: 14, ls: 2.5 }));
  n3.push(display(x + 24, PANEL.y + 506, "8,996", { size: 64 }));
}

// ---------------------------------------------------------------- the rule under all three
con.push(line(28, 742, 1572, 742));
con.push(ticks(28, 742, 1572, 742, 96, 5, 8, 1));
lbl.push(mono(800, 790, "EVERY STEP USES BRAND-NEW PROMPTS: NOTHING IS SERVED FROM CACHE", { anchor: "middle", size: 17, ls: 3 }));

writePlateX("tests", "Three tests", { con, main, det, acc, lbl }, [
  { name: "t1", w: 1.6, items: t1 },
  { name: "t2", w: 1.6, items: t2 },
  { name: "t3", w: 1.6, items: t3 },
  { name: "n1", w: 0, items: n1 },
  { name: "n2", w: 0, items: n2 },
  { name: "n3", w: 0, items: n3 },
]);
