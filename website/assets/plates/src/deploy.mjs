// deploy: FROM A PUSH TO THE LIVE SITE. What happens when a commit lands on main (FACTS.md,
// "How it works" 7):
//   1 a push to main: d2f2306 (14 Oct 2026) is the newest, 48a073c (5 Oct) the first deployed.
//   2 GitHub Actions, qq website-postsubmit (.github/workflows/qq-website-postsubmit.yml:1-8):
//     drift check, pnpm install --frozen-lockfile, pnpm build (prebuild: apps:check and
//     projects:check, package.json:33), pnpm test, result sink. 25 runs for the 24 pushes from
//     8f6988a, all passed. It deploys nothing (infra/repo.toml:15-17).
//   3 Vercel's GitHub app builds with vercel.json:3-5 and makes a Production deployment
//     (vercel[bot]); www.quirq.dev serves it (quirq.dev answers 308 to www).
//   4 the 25 production deploys, placed at their real times, 5 to 14 Oct 2026 (UTC).
// Keyed groups: K-1 the push ("push"), K-2 the build steps ("built"), K-3 the tests
// ("tested"), K-4 Vercel ("Vercel's"), K-5 the live site ("live"), K-6 the 25 deploys
// ("twenty-five"). L-acc is the arrow into the live site.
//
//   node assets/plates/src/deploy.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, display, writePlate, P, arrowHead, arrow, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(line(50, 128, 1560, 128));
con.push(ticks(50, 128, 1560, 128, 60, 5, 5, -1));
con.push(centreLine(360, 140, 360, 760));
con.push(centreLine(380, 268, 1540, 268));
con.push(centreLine(380, 600, 1540, 600));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- headings
lbl.push(mono(50, 112, "1 · A PUSH", { size: 19, ls: 4 }));
lbl.push(mono(400, 112, "2 · BUILT AND TESTED", { size: 19, ls: 4 }));
lbl.push(mono(400, 444, "3 · LIVE", { size: 19, ls: 4 }));

// ---------------------------------------------------------------- 1 · main, as a line of commits
const GX = 120;
main.push(line(GX, 190, GX, 700));
for (let i = 0; i < 7; i++) det.push(circle(GX, 190 + i * 85, i === 0 ? 13 : 9));
lbl.push(mono(GX - 4, 160, "main", { size: 20, ls: 1, anchor: "middle" }));
lbl.push(mono(GX + 30, 196, "d2f2306", { size: 18, ls: 0 }));
lbl.push(mono(GX + 30, 222, "14 OCT 2026", { size: 15, ls: 2 }));
lbl.push(mono(GX + 30, 706, "48a073c", { size: 18, ls: 0 }));
lbl.push(mono(GX + 30, 732, "5 OCT 2026", { size: 15, ls: 2 }));

// ---------------------------------------------------------------- 2 · GitHub Actions (frame)
lbl.push(mono(400, 172, "GITHUB ACTIONS · qq website-postsubmit", { size: 18, ls: 2 }));
lbl.push(note(400, 206, "generated from quirq-ai/infra-config, on every push to main", { size: 22 }));
const STEP = [
  [400, 150, "drift check"],
  [580, 270, "pnpm install"],
  [880, 180, "pnpm build"],
  [1090, 170, "pnpm test"],
  [1290, 170, "result sink"],
];
for (const [x, w] of STEP) main.push(rect(x, 236, w, 64, 12));
lbl.push(note(1300, 340, "deploys nothing", { size: 23 }));

// ---------------------------------------------------------------- 3 · Vercel (frame)
lbl.push(mono(400, 488, "VERCEL GITHUB APP", { size: 18, ls: 2 }));
main.push(rect(400, 510, 380, 170, 12));
lbl.push(mono(420, 542, "vercel.json", { size: 17, ls: 2 }));
det.push(line(420, 556, 760, 556));
main.push(rect(860, 556, 250, 88, 12));
// the live site: a globe
const GLX = 1340, GLY = 600, GR = 58;
main.push(circle(GLX, GLY, GR));
det.push(path_(`M${P(GLX - GR, GLY)}L${P(GLX + GR, GLY)}`));
det.push(path_(`M${P(GLX, GLY - GR)}Q${P(GLX + 40, GLY)} ${P(GLX, GLY + GR)}M${P(GLX, GLY - GR)}Q${P(GLX - 40, GLY)} ${P(GLX, GLY + GR)}`));
det.push(path_(`M${P(GLX - 50, GLY - 28)}Q${P(GLX, GLY - 18)} ${P(GLX + 50, GLY - 28)}M${P(GLX - 50, GLY + 28)}Q${P(GLX, GLY + 18)} ${P(GLX + 50, GLY + 28)}`));
lbl.push(note(400, 716, "each pull request gets a preview", { size: 22 }));

// ---------------------------------------------------------------- 4 · the 25 deploys: the axis (frame)
const AX0 = 400, AX1 = 1540, AY = 812;
const T0 = Date.UTC(2026, 9, 5), T1 = Date.UTC(2026, 9, 15);
const xAt = (t) => AX0 + ((t - T0) / (T1 - T0)) * (AX1 - AX0);
main.push(line(AX0, AY, AX1, AY));
{
  let d = "";
  for (let day = 0; day <= 10; day++) {
    const x = AX0 + (day / 10) * (AX1 - AX0);
    d += `M${P(x, AY)}L${P(x, AY + 9)}`;
  }
  det.push(path_(d));
}
lbl.push(mono(AX0, 842, "5 OCT", { size: 15, ls: 2 }));
lbl.push(mono(AX1, 842, "15 OCT 2026", { size: 15, ls: 2, anchor: "end" }));

// ---------------------------------------------------------------- L-acc: into the live site
acc.push(arrow(1112, 600, 1272, 600, 13));

writePlate("deploy", "From a push to the live site: GitHub Actions builds and tests, Vercel deploys", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-1 · the push: main splits into the two lanes
groups[1] = {
  w: 2.6,
  items: [
    circle(GX, 190, 19),
    path_(`M${P(GX + 10, 204)}C${P(170, 280)} ${P(260, 268)} ${P(392, 268)}` + arrowHead(392, 268, 0, 12)),
    path_(`M${P(GX + 8, 208)}C${P(200, 330)} ${P(260, 600)} ${P(392, 600)}` + arrowHead(392, 600, 0, 12)),
  ],
};
// K-2 · built: drift check, install, build
groups[2] = {
  w: 2.2,
  items: [
    mono(475, 274, "drift check", { size: 18, ls: 0, anchor: "middle" }),
    arrow(550, 268, 578, 268, 9),
    mono(715, 266, "pnpm install", { size: 18, ls: 0, anchor: "middle" }),
    mono(715, 288, "frozen lockfile", { size: 14, ls: 1, anchor: "middle" }),
    arrow(850, 268, 878, 268, 9),
    mono(970, 274, "pnpm build", { size: 18, ls: 0, anchor: "middle" }),
    note(880, 340, "prebuild: apps:check,", { size: 22 }),
    note(880, 366, "projects:check", { size: 22 }),
  ],
};
// K-3 · tested: test, the result, the tally
groups[3] = {
  w: 2.2,
  items: [
    arrow(1060, 268, 1088, 268, 9),
    mono(1175, 274, "pnpm test", { size: 18, ls: 0, anchor: "middle" }),
    arrow(1260, 268, 1288, 268, 9),
    mono(1375, 274, "result sink", { size: 18, ls: 0, anchor: "middle" }),
    mono(400, 360, "25 RUNS FOR 24 PUSHES", { size: 17, ls: 2 }),
    mono(400, 386, "ALL PASSED", { size: 17, ls: 2 }),
  ],
};
// K-4 · Vercel: its build settings, the production deployment
groups[4] = {
  w: 2.4,
  items: [
    mono(420, 588, '"framework": "gatsby",', { size: 18, ls: 0 }),
    mono(420, 618, '"buildCommand": "pnpm build",', { size: 18, ls: 0 }),
    mono(420, 648, '"outputDirectory": "public"', { size: 18, ls: 0 }),
    arrow(780, 600, 856, 600, 11),
    mono(985, 592, "PRODUCTION", { size: 18, ls: 3, anchor: "middle" }),
    mono(985, 620, "by vercel[bot]", { size: 16, ls: 0, anchor: "middle" }),
  ],
};
// K-5 · live: the address under the globe
groups[5] = {
  w: 2.4,
  items: [
    mono(GLX, 690, "www.quirq.dev", { size: 22, ls: 0, anchor: "middle" }),
    note(GLX, 720, "quirq.dev answers 308 to www", { size: 21, anchor: "middle" }),
  ],
};
// K-6 · the 25 production deploys, at their times (UTC)
{
  const DEPLOYS = [
    "10-05T12:11", "10-05T18:13", "10-05T19:16", "10-06T17:04", "10-06T17:17", "10-07T01:04", "10-07T18:25",
    "10-08T16:00", "10-08T18:50", "10-08T20:39", "10-08T21:26", "10-09T01:05", "10-09T09:48", "10-09T12:51",
    "10-09T18:14", "10-09T20:03", "10-09T22:42", "10-10T09:22", "10-12T10:30", "10-13T09:17", "10-13T12:48",
    "10-13T15:22", "10-13T15:28", "10-14T00:07", "10-14T00:54",
  ];
  if (DEPLOYS.length !== 25) throw new Error("expected 25 deploys");
  const items = DEPLOYS.map((s) => {
    const x = xAt(Date.parse(`2026-${s}:00Z`));
    return path_(`M${P(x, AY)}L${P(x, AY - 26)}`);
  });
  items.push(display(AX0, 776, "25", { size: 46 }));
  items.push(mono(AX0 + 56, 770, "PRODUCTION DEPLOYS, ONE PER PUSH TO main", { size: 16, ls: 2 }));
  groups[6] = { w: 2.6, items };
}
appendKeyed("deploy", groups);
