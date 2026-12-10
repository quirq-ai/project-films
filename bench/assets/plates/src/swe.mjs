// swe: FIFTY REAL BUGS. Frame 13 (night). SWE-bench Verified Mini as the board runs it
// (src/app.js:75-77): 50 real GitHub issues (25 Django, 25 Sphinx; two real titles from
// swe/tasks.csv:3 and :38); the model works alone in the project's official Docker image
// with only a shell (mini-SWE-agent, one command per reply, up to 250 steps), no network;
// the official grader applies its patch, and it counts as resolved when the hidden tests
// that must start passing do and every test that passed still passes.
//
// Scene-owned groups: X-issues (the deck, on "fifty"), X-term (the terminal, on
// "terminal"), X-net (the network, cut, on "no network"). The accent is the container.
//
//   node assets/plates/src/swe.mjs

import { W, H, line, circle, ellipse, rect, path_, P, arrow, hatch, ticks, mono, note, writing, file, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const issues = [], term = [], net = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(40, 760, 1570, 760));
con.push(ticks(40, 760, 1570, 760, 96, 5, 8, -1));

// ---------------------------------------------------------------- 50 issues
for (let j = 5; j >= 1; j--) issues.push(path_(`M${P(60 + j * 7, 210 - j * 7)}L${P(470 + j * 7, 210 - j * 7)}L${P(470 + j * 7, 520 - j * 7)}`));
issues.push(rect(60, 210, 410, 170, 10));
issues.push(circle(92, 240, 9), circle(92, 240, 2.5));
issues.push(mono(112, 246, "django/django · 11815", { size: 16, ls: 1 }));
issues.push(note(84, 292, "Migrations uses value of enum object", { size: 23 }));
issues.push(note(84, 322, "instead of its name.", { size: 23 }));
issues.push(line(84, 350, 300, 350));
issues.push(rect(60, 400, 410, 120, 10));
issues.push(circle(92, 430, 9), circle(92, 430, 2.5));
issues.push(mono(112, 436, "sphinx-doc/sphinx · 8265", { size: 16, ls: 1 }));
issues.push(note(84, 482, "docstring default arg is broken", { size: 23 }));
issues.push(mono(60, 566, "50 REAL GITHUB ISSUES", { size: 17, ls: 3, weight: 600 }));
issues.push(mono(60, 596, "25 DJANGO · 25 SPHINX", { size: 15, ls: 3 }));
issues.push(mono(60, 624, "SWE-BENCH VERIFIED MINI", { size: 15, ls: 3 }));
issues.push(arrow(482, 420, 546, 420, 10));

// ---------------------------------------------------------------- the container (accent)
const CT = { x: 560, y: 180, w: 500, h: 470 };
acc.push(rect(CT.x, CT.y, CT.w, CT.h, 18));
lbl.push(mono(CT.x + 24, CT.y + 36, "THE PROJECT'S OFFICIAL DOCKER IMAGE", { size: 14, ls: 2 }));
lbl.push(mono(CT.x + 30, CT.y + 412, "mini-SWE-agent · ONE SHELL COMMAND A REPLY", { size: 13, ls: 1 }));
lbl.push(mono(CT.x + 30, CT.y + 438, "UP TO 250 STEPS", { size: 13, ls: 1.5 }));
lbl.push(note(CT.x + CT.w / 2, CT.y + CT.h + 48, "alone, with only a shell", { anchor: "middle", size: 26 }));

// the terminal inside it
const T = { x: CT.x + 30, y: CT.y + 60, w: CT.w - 60, h: 310 };
term.push(rect(T.x, T.y, T.w, T.h, 10));
term.push(line(T.x, T.y + 36, T.x + T.w, T.y + 36));
for (let i = 0; i < 3; i++) term.push(circle(T.x + 22 + i * 20, T.y + 18, 5));
const rows = [[T.y + 74, true], [T.y + 104, false], [T.y + 126, false], [T.y + 166, true], [T.y + 196, false], [T.y + 218, false], [T.y + 240, false], [T.y + 280, true]];
rows.forEach(([y, prompt], i) => {
  if (prompt) {
    term.push(mono(T.x + 22, y + 6, "$", { size: 18, ls: 0, weight: 600 }));
    if (i < rows.length - 1) term.push(path_(`M${P(T.x + 48, y)}L${P(T.x + 48 + 170 + (i % 3) * 60, y)}`));
  } else term.push(writing(T.x + 22, y, T.w - 80 - (i % 2) * 90, 1, 18, i + 3));
});
term.push(rect(T.x + 48, rows[rows.length - 1][0] - 12, 14, 22, 2));
term.push(hatch(T.x + 50, rows[rows.length - 1][0] - 10, 10, 18, 4, -45));

// ---------------------------------------------------------------- no network
const G = { cx: CT.x + CT.w / 2, cy: 118, r: 26 };
net.push(circle(G.cx, G.cy, G.r));
net.push(ellipse(G.cx, G.cy, G.r * 0.45, G.r));
net.push(path_(`M${P(G.cx - G.r, G.cy)}L${P(G.cx + G.r, G.cy)}M${P(G.cx - G.r * 0.86, G.cy - 13)}L${P(G.cx + G.r * 0.86, G.cy - 13)}M${P(G.cx - G.r * 0.86, G.cy + 13)}L${P(G.cx + G.r * 0.86, G.cy + 13)}`));
net.push(path_(`M${P(G.cx, G.cy + G.r)}L${P(G.cx, CT.y)}`));
net.push(path_(`M${P(G.cx - 16, 146)}L${P(G.cx + 16, 170)}M${P(G.cx + 16, 146)}L${P(G.cx - 16, 170)}`));
net.push(mono(G.cx + 46, G.cy + 6, "NO NETWORK", { size: 16, ls: 3, weight: 600 }));

// ---------------------------------------------------------------- patch, grader, resolved
main.push(arrow(CT.x + CT.w + 10, 420, 1116, 420, 10));
main.push(file(1124, 330, 108, 136));
det.push(path_(`M${P(1140, 372)}L${P(1152, 372)}M${P(1140, 400)}L${P(1152, 400)}M${P(1146, 394)}L${P(1146, 406)}M${P(1140, 428)}L${P(1152, 428)}M${P(1146, 422)}L${P(1146, 434)}`));
det.push(writing(1162, 372, 56, 3, 28, 7));
lbl.push(mono(1178, 496, "ITS PATCH", { anchor: "middle", size: 14, ls: 2.5 }));
main.push(arrow(1242, 398, 1290, 398, 10));
const GR = { x: 1300, y: 230, w: 266, h: 300 };
main.push(rect(GR.x, GR.y, GR.w, GR.h, 12));
lbl.push(mono(GR.x + 18, GR.y + 34, "THE OFFICIAL GRADER", { size: 14, ls: 1.5 }));
main.push(line(GR.x, GR.y + 52, GR.x + GR.w, GR.y + 52));
for (const [i, a, b] of [[0, "HIDDEN TESTS THAT", "MUST START PASSING"], [1, "TESTS THAT PASSED", "STILL PASS"]]) {
  const y = GR.y + 96 + i * 104;
  main.push(rect(GR.x + 18, y - 18, 30, 30, 4));
  det.push(path_(`M${P(GR.x + 24, y - 3)}L${P(GR.x + 31, y + 5)}L${P(GR.x + 44, y - 12)}`));
  lbl.push(mono(GR.x + 62, y - 2, a, { size: 14, ls: 1 }));
  lbl.push(mono(GR.x + 62, y + 20, b, { size: 14, ls: 1 }));
}
main.push(arrow(GR.x + GR.w / 2, GR.y + GR.h + 8, GR.x + GR.w / 2, GR.y + GR.h + 54, 10));
main.push(rect(GR.x + 24, GR.y + GR.h + 62, GR.w - 48, 62, 8));
det.push(rect(GR.x + 30, GR.y + GR.h + 68, GR.w - 60, 50, 5));
lbl.push(mono(GR.x + GR.w / 2, GR.y + GR.h + 101, "RESOLVED", { anchor: "middle", size: 22, ls: 6, weight: 600 }));

writePlateX("swe", "Fifty real bugs", { con, main, det, acc, lbl }, [
  { name: "issues", w: 2.2, items: issues },
  { name: "term", w: 1.8, items: term },
  { name: "net", w: 2.4, items: net },
]);
