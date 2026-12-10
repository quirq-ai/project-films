// build: CHECK, BUILD, READ. Every pull request (and every push to main) runs
// .github/workflows/ci.yml:3-20: npm ci, npm run check, npm test, npm run build. The check
// (scripts/check.mjs:6-19) holds each topic to the rules. The build (package.json:18) runs
// turbo, which builds each topic with `present build` (README into the overview, GOAL and
// outputs into reading pages, the app built and copied); then scripts/build-hub.mjs reads
// every topic README for its title, first paragraph and Status and writes the index with
// its legend and topic map (scripts/build-hub.mjs:28-56, 91-106). Vercel runs the same build
// and serves dist/ (vercel.json). The three output lines are from a local run of the
// cloned commit f7991fc on 10 Dec 2026 (FACTS.md).
// Keyed: K-1 pull request and CI, K-2 the check, K-3 present (pages), K-4 build-hub (index
// and map), K-5 the README read (the accent), K-6 Vercel and the site.
//
//   node assets/plates/src/build.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, hatchCircle, ticks, file, folder, writing, register, mono, note, writePlate, P, arrowHead, ellipse } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
const MID = 440; // between the CI band and the build band
con.push(centreLine(110, MID, 1490, MID));
con.push(ticks(110, 860, 1490, 860, 69, 5, 5, -1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
lbl.push(mono(1490, MID - 12, "ON EVERY PULL REQUEST", { anchor: "end", size: 15, ls: 4 }));
lbl.push(mono(1490, MID + 26, "THE BUILD", { anchor: "end", size: 15, ls: 4 }));

writePlate("build", "Check, build, read: CI, present, build-hub, Vercel", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};
const head = (x, y, s, size = 20) => mono(x, y, s, { size, ls: 0.5, weight: 600 });

// K-1 a pull request runs CI
{
  const items = [];
  // a merge glyph
  items.push(circle(150, 160, 11), circle(150, 300, 11), circle(236, 196, 11));
  items.push(path_(`M${P(150, 171)}L${P(150, 289)}`));
  items.push(path_(`M${P(236, 207)}Q${P(236, 262)} ${P(161, 296)}`));
  items.push(mono(110, 352, "PULL REQUEST", { size: 19, ls: 3 }));
  items.push(note(110, 384, "or a push to main", { size: 22 }));
  items.push(path_(`M${P(290, 236)}L${P(388, 236)}` + arrowHead(388, 236, 0, 12)));
  items.push(rect(400, 126, 440, 270, 10));
  items.push(head(424, 164, ".github/workflows/ci.yml", 18));
  items.push(line(400, 182, 840, 182));
  ["npm ci", "npm run check", "npm test", "npm run build"].forEach((s, i) => {
    const y = 222 + i * 44;
    items.push(rect(426, y - 20, 22, 22, 4));
    items.push(path_(`M${P(431, y - 9)}L${P(436, y - 4)}L${P(444, y - 15)}`));
    items.push(mono(464, y - 2, s, { size: 22, ls: 0.5 }));
  });
  groups[1] = { w: 2.4, items };
}

// K-2 the check
{
  const items = [];
  items.push(path_(`M${P(700, 264)}L${P(926, 264)}` + arrowHead(926, 264, 0, 12)));
  items.push(head(940, 156, "scripts/check.mjs"));
  const rules = [
    "each topic has README, GOAL, AGENTS, output/",
    "its Status is one of the five",
    "outputs named YYYY-MM-DD-<short-name>",
    "only the ticked formats hold files",
    "every output listed in its README",
  ];
  rules.forEach((r, i) => {
    items.push(circle(948, 186 + i * 34, 3.5));
    items.push(note(966, 194 + i * 34, r, { size: 22 }));
  });
  items.push(mono(940, 384, "check: 1 topic(s) follow the rules: llm-serving", { size: 15, ls: 0 }));
  groups[2] = { w: 2.4, items };
}

// K-3 present: each topic becomes pages
{
  const items = [];
  items.push(folder(110, 500, 176, 132, 0.4));
  for (let i = 0; i < 3; i++) items.push(file(132 + i * 46, 556, 32, 44));
  items.push(head(110, 668, "llm-serving/"));
  items.push(path_(`M${P(296, 566)}L${P(382, 566)}` + arrowHead(382, 566, 0, 12)));
  items.push(path_(`M${P(620, 396)}L${P(620, 466)}` + arrowHead(620, 466, Math.PI / 2, 12)));
  items.push(mono(636, 426, "turbo run build", { size: 16, ls: 0.5 }));
  items.push(rect(394, 478, 400, 236, 10));
  items.push(head(418, 516, "present build"));
  items.push(line(394, 534, 794, 534));
  items.push(note(418, 574, "README.md: the overview", { size: 22 }));
  items.push(note(418, 610, "GOAL.md, outputs: reading pages", { size: 22 }));
  items.push(note(418, 646, "the app: built, then copied in", { size: 22 }));
  items.push(mono(418, 692, "dist/llm-serving/", { size: 17, ls: 0.5 }));
  items.push(mono(394, 744, "present: wrote 6 page(s), 1 file(s)", { size: 15, ls: 0 }));
  items.push(mono(394, 766, "and 1 app(s) to dist/", { size: 15, ls: 0 }));
  groups[3] = { w: 2.4, items };
}

// K-4 build-hub: the index, its legend and the topic map
{
  const items = [];
  items.push(path_(`M${P(800, 596)}L${P(844, 596)}` + arrowHead(844, 596, 0, 12)));
  items.push(rect(856, 478, 440, 236, 10));
  items.push(head(880, 516, "scripts/build-hub.mjs"));
  items.push(line(856, 534, 1296, 534));
  items.push(note(880, 574, "writes the index:", { size: 22 }));
  items.push(note(880, 610, "contents, legend, topic map", { size: 22 }));
  items.push(mono(880, 692, "dist/index.html", { size: 17, ls: 0.5 }));
  // the map: quirq at the centre, the topic filled (published)
  items.push(circle(1222, 640, 52), circle(1222, 640, 18));
  items.push(path_(`M${P(1222, 622)}L${P(1222, 596)}`));
  items.push(circle(1222, 588, 8), hatchCircle(1222, 588, 7, 4, -45));
  items.push(mono(856, 744, "build-hub: wrote 1 topic(s) to dist/:", { size: 15, ls: 0 }));
  items.push(mono(856, 766, "llm-serving", { size: 15, ls: 0 }));
  groups[4] = { w: 2.4, items };
}

// K-5 read from each README: title, first paragraph, Status (the accent)
{
  const items = [];
  items.push(path_(`M${P(198, 690)}L${P(198, 814)}L${P(1250, 814)}L${P(1250, 726)}` + arrowHead(1250, 726, -Math.PI / 2, 13)));
  items.push(mono(240, 806, "README.md: title, first paragraph, Status", { size: 18, ls: 0.5 }));
  groups[5] = { w: 3.2, items };
}

// K-6 Vercel runs the same build and serves dist/
{
  const items = [];
  items.push(path_(`M${P(1302, 596)}L${P(1340, 596)}` + arrowHead(1340, 596, 0, 12)));
  items.push(head(1352, 516, "vercel.json"));
  items.push(mono(1352, 548, "npm run build", { size: 16, ls: 0 }));
  items.push(mono(1352, 572, "serves dist/", { size: 16, ls: 0 }));
  items.push(circle(1430, 646, 40));
  items.push(ellipse(1430, 646, 17, 40));
  items.push(path_(`M${P(1390, 646)}L${P(1470, 646)}M${P(1396, 626)}L${P(1464, 626)}M${P(1396, 666)}L${P(1464, 666)}`));
  items.push(mono(1352, 716, "research.quirq.dev", { size: 18, ls: 0, weight: 600 }));
  groups[6] = { w: 2.4, items };
}

appendKeyed("build", groups);
