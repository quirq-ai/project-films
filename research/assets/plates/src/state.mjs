// state: ONE ROW, THREE STATES. A topic's state is the Status row of its README
// (llm-serving/README.md:12, "| Status | Published |"; the template starts it at Proposed,
// _template/README.md:7). The three states the hub shows, with the README's own meanings
// (README.md:60-62), and the two side states (README.md:63-64). Each station is drawn the
// way the hub's map draws a topic (packages/theme/visuals.mjs:30-31): hollow, ringed and
// pulsing, filled. Keyed groups: K-1 the row, K-2 proposed, K-3 researching (with the
// agreed goal that moves it, AGENTS.md:58-61), K-4 published (the accent).
//
//   node assets/plates/src/state.mjs

import { W, H, line, circle, rect, path_, centreLine, hatchCircle, ticks, file, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const CY = 470; // the track
const SX = [270, 800, 1330]; // stations
const R = 40;

// ---------------------------------------------------------------- construction
con.push(centreLine(110, CY, 1490, CY));
for (const x of SX) con.push(centreLine(x, CY - 120, x, CY + 200));
con.push(ticks(110, CY + 226, 1490, CY + 226, 69, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- side states (base, quiet)
const BY = 790;
for (const [x, name, m1] of [[270, "PAUSED", "Work stopped for now; findings so far still stand."], [800, "ARCHIVED", "No further work planned."]]) {
  det.push(circle(x, BY - 6, 12));
  lbl.push(mono(x + 26, BY + 1, name, { size: 19, ls: 3 }));
  lbl.push(note(x + 26, BY + 34, m1, { size: 22 }));
}
lbl.push(mono(110, BY - 50, "ALSO ALLOWED", { size: 16, ls: 4 }));
lbl.push(mono(1490, BY - 50, "THE HUB'S MAP", { anchor: "end", size: 16, ls: 4 }));
lbl.push(note(1490, BY + 1, "filled when published, ringed and pulsing", { anchor: "end", size: 22 }));
lbl.push(note(1490, BY + 34, "while in research, hollow otherwise", { anchor: "end", size: 22 }));

writePlate("state", "One row, three states: proposed, researching, published", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};
const station = (x, name, lines) => {
  const out = [mono(x, CY + 92, name, { anchor: "middle", size: 26, ls: 4, weight: 600 })];
  lines.forEach((s, i) => out.push(note(x, CY + 132 + i * 30, s, { anchor: "middle", size: 24 })));
  return out;
};

// K-1 the Status row of the README
{
  const items = [];
  items.push(file(470, 116, 54, 70));
  items.push(writing(480, 146, 30, 2, 14, 6));
  items.push(rect(548, 128, 520, 56, 6));
  items.push(line(760, 128, 760, 184));
  items.push(mono(574, 165, "Status", { size: 26, ls: 1 }));
  items.push(mono(786, 165, "Published", { size: 26, ls: 1, weight: 600 }));
  items.push(mono(548, 222, "llm-serving/README.md, line 12", { size: 17, ls: 1 }));
  items.push(path_(`M${P(1068, 156)}Q${P(1330, 156)} ${P(1330, CY - R - 30)}` + arrowHead(1330, CY - R - 30, Math.PI / 2, 12)));
  items.push(note(548, 262, "one row; the template starts it at Proposed", { size: 23 }));
  groups[1] = { w: 2.4, items };
}

// K-2 proposed: hollow
{
  const x = SX[0], items = [];
  items.push(circle(x, CY, R));
  items.push(...station(x, "PROPOSED", ["Folder created;", "goal being defined."]));
  groups[2] = { w: 2.4, items };
}

// K-3 researching: ringed, with the agreed goal that moves it there
{
  const x = SX[1], items = [];
  items.push(path_(`M${P(SX[0] + R + 18, CY)}L${P(x - R - 30, CY)}` + arrowHead(x - R - 30, CY, 0, 13)));
  items.push(mono((SX[0] + x) / 2, CY - 22, "GOAL AGREED", { anchor: "middle", size: 18, ls: 3 }));
  items.push(circle(x, CY, R));
  items.push(circle(x, CY, R + 14));
  items.push(circle(x, CY, R + 28));
  items.push(...station(x, "RESEARCHING", ["Goal agreed;", "research under way."]));
  groups[3] = { w: 2.4, items };
}

// K-4 published: filled, the accent
{
  const x = SX[2], items = [];
  items.push(path_(`M${P(SX[1] + R + 46, CY)}L${P(x - R - 18, CY)}` + arrowHead(x - R - 18, CY, 0, 13)));
  items.push(mono((SX[1] + x) / 2 + 14, CY - 22, "OUTPUT VERIFIED", { anchor: "middle", size: 18, ls: 3 }));
  items.push(circle(x, CY, R));
  items.push(hatchCircle(x, CY, R - 4, 7, -45));
  items.push(...station(x, "PUBLISHED", ["At least one requested output", "is published and verified."]));
  groups[4] = { w: 3.2, items };
}

appendKeyed("state", groups);
