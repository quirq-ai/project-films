// folder: ONE FOLDER PER TOPIC. The template (_template/, copied by scripts/new-topic.sh)
// and the topic it made, llm-serving/, with its real files: GOAL.md with the requested
// outputs ticked as in llm-serving/GOAL.md:67-70, AGENTS.md with one of its own checks
// (llm-serving/AGENTS.md:28), README.md with the finding format of _template/README.md:25,
// package.json, and output/ with its four format folders and what they hold. The folder
// engraves first; each named part is a keyed group the scene draws on its word:
// K-1 template, K-2 goal, K-3 guide, K-4 findings, K-5 outputs (the accent).
//
//   node assets/plates/src/folder.mjs

import { W, H, line, rect, path_, centreLine, hatch, ticks, file, folder, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
const FX = 520, FY = 128, FW = 1000, FH = 722; // the topic folder
con.push(centreLine(FX - 40, FY + 40, FX - 40, FY + FH));
con.push(ticks(FX, FY + FH + 16, FX + FW, FY + FH + 16, 50, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the topic folder (L-main)
const TAB = 330;
main.push(path_(`M${P(FX, FY + 40)}L${P(FX, FY + FH)}L${P(FX + FW, FY + FH)}L${P(FX + FW, FY + 40)}L${P(FX + TAB + 34, FY + 40)}L${P(FX + TAB, FY)}L${P(FX + 10, FY)}Q${P(FX, FY)} ${P(FX, FY + 10)}Z`));
lbl.push(mono(FX + 26, FY + 29, "llm-serving/", { size: 24, ls: 1, weight: 600 }));
lbl.push(mono(FX + FW, FY + 26, "ONE TOPIC", { anchor: "end", size: 17, ls: 4 }));

// rows inside the folder: GOAL, AGENTS, README, package.json, output/
const ROW = [180, 300, 420, 552, 650];
const FILEX = FX + 34, NAMEX = FX + 124, RX = FX + 540;
for (const y of ROW.slice(1)) con.push(line(FX + 24, y - 14, FX + FW - 24, y - 14));

// package.json, part of the base drawing (the narration does not name it)
{
  const y = ROW[3];
  main.push(file(FILEX, y, 56, 72));
  det.push(writing(FILEX + 10, y + 30, 32, 2, 14, 4));
  lbl.push(mono(NAMEX, y + 30, "package.json", { size: 24, ls: 1 }));
  lbl.push(note(NAMEX, y + 64, "builds its own pages", { size: 25 }));
  lbl.push(mono(RX, y + 30, '"build": "present build"', { size: 19, ls: 0.5 }));
  lbl.push(mono(RX, y + 60, '"dev": "present dev"', { size: 19, ls: 0.5 }));
}

writePlate("folder", "One folder per topic: the template and llm-serving", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};

// K-1 the template and the script that copies it
{
  const items = [];
  items.push(folder(112, 150, 220, 168, 0.36));
  for (let i = 0; i < 4; i++) items.push(file(138 + i * 44, 206, 30, 40));
  items.push(mono(112, 352, "_template/", { size: 24, ls: 1, weight: 600 }));
  items.push(path_(`M${P(342, 232)}L${P(FX - 14, 232)}` + arrowHead(FX - 14, 232, 0, 13)));
  items.push(mono(112, 418, "scripts/new-topic.sh", { size: 20, ls: 0.5 }));
  items.push(mono(112, 448, "llm-serving", { size: 20, ls: 0.5 }));
  items.push(note(112, 500, "copies the template,", { size: 25 }));
  items.push(note(112, 532, "fills in {{TOPIC}}, {{DATE}}", { size: 25 }));
  groups[1] = { w: 2.4, items };
}

// K-2 GOAL.md: the questions and the requested outputs, ticked as llm-serving asked
{
  const y = ROW[0], items = [];
  items.push(file(FILEX, y, 56, 72));
  items.push(writing(FILEX + 10, y + 30, 32, 2, 14, 2));
  items.push(mono(NAMEX, y + 30, "GOAL.md", { size: 24, ls: 1, weight: 600 }));
  items.push(note(NAMEX, y + 64, "the questions, and the outputs asked for", { size: 25 }));
  items.push(mono(RX + 40, y + 14, "REQUESTED OUTPUTS", { size: 16, ls: 3 }));
  const fm = [["onepager", true], ["slide", false], ["report", true], ["app", true]];
  fm.forEach(([f, on], i) => {
    const bx = RX + 40 + (i % 2) * 200, by = y + 30 + Math.floor(i / 2) * 40;
    items.push(rect(bx, by, 24, 24, 4));
    if (on) items.push(path_(`M${P(bx + 5, by + 12)}L${P(bx + 10, by + 18)}L${P(bx + 19, by + 6)}`));
    items.push(mono(bx + 36, by + 19, f, { size: 20, ls: 0.5 }));
  });
  groups[2] = { w: 2.4, items };
}

// K-3 AGENTS.md: the guide for the agent
{
  const y = ROW[1], items = [];
  items.push(file(FILEX, y, 56, 72));
  items.push(writing(FILEX + 10, y + 30, 32, 2, 14, 3));
  items.push(mono(NAMEX, y + 30, "AGENTS.md", { size: 24, ls: 1, weight: 600 }));
  items.push(note(NAMEX, y + 64, "the guide for the agent", { size: 25 }));
  items.push(mono(RX, y + 14, "HOW TO VERIFY", { size: 16, ls: 3 }));
  items.push(note(RX, y + 48, "Links point at the benchmark repo", { size: 23 }));
  items.push(note(RX, y + 76, "at a full commit hash, not at main.", { size: 23 }));
  groups[3] = { w: 2.4, items };
}

// K-4 README.md: status, findings, published outputs
{
  const y = ROW[2], items = [];
  items.push(file(FILEX, y, 56, 72));
  items.push(writing(FILEX + 10, y + 30, 32, 2, 14, 5));
  items.push(mono(NAMEX, y + 30, "README.md", { size: 24, ls: 1, weight: 600 }));
  items.push(note(NAMEX, y + 64, "status, findings, published outputs", { size: 25 }));
  items.push(mono(RX, y + 10, "EACH FINDING", { size: 16, ls: 3 }));
  items.push(mono(RX, y + 40, "**Finding in one sentence.**", { size: 18, ls: 0 }));
  items.push(mono(RX, y + 68, "Source: [title](link).", { size: 18, ls: 0 }));
  items.push(mono(RX, y + 96, "Verified: YYYY-MM-DD.", { size: 18, ls: 0 }));
  groups[4] = { w: 2.4, items };
}

// K-5 output/: one folder per format; only the ticked ones hold files (the accent)
{
  const y = ROW[4], items = [];
  items.push(folder(FILEX - 2, y + 4, 62, 50, 0.4));
  items.push(mono(NAMEX, y + 30, "output/", { size: 24, ls: 1, weight: 600 }));
  const cols = [["onepager/", "2 one-pagers"], ["slide/", "README only"], ["report/", "2 reports"], ["app/", "1 app"]];
  cols.forEach(([name, held], i) => {
    const x = NAMEX + i * 220, top = y + 56;
    items.push(folder(x, top, 46, 36, 0.42));
    if (name !== "slide/") items.push(hatch(x + 4, top + 12, 38, 22, 6, -45));
    items.push(mono(x + 58, top + 16, name, { size: 19, ls: 0.5 }));
    items.push(mono(x + 58, top + 42, held, { size: 16, ls: 1 }));
  });
  items.push(note(NAMEX, y + 160, "only the ticked formats may hold files", { size: 25 }));
  groups[5] = { w: 3.0, items };
}

appendKeyed("folder", groups);
