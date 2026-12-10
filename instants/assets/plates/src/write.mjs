// write: WRITE, THEN CHECK. What happens to the collected material (research/generate.mjs,
// research/engine.mjs), shown on the Solar Claude Observatory record (posts/solar-claude.json
// in Curie, FACTS.md). Claude writes one post as JSON against a fixed schema: through the API
// with a tool call when ANTHROPIC_API_KEY is set, else through the claude CLI with
// --json-schema (generate.mjs:226-233, 254-262, 531-544). Then every slide is checked
// (generate.mjs:343-410): a figure keeps its place only with a source id that exists (or git,
// when the figures are git facts), and a chart only when its values appear in that source's
// text; otherwise the item or slide is deleted. The post is written to posts/<slug>.json in the
// store (engine.mjs:278-292), which is the Spacehub project quirq/curie once a space is
// connected and syncs both ways (README.md:44-48); the public site reads it (README.md:92).
//
// Keyed groups, revealed on the narrator's words: K-1 "writes" (the post as JSON), K-2
// "figure" (the check's rules), K-3 "Curie" (the file, Curie and the site). The accent, on
// "deleted", strikes a figure that has no valid source.
//
//   node assets/plates/src/write.mjs

import { W, H, line, rect, circle, path_, writing, register, mono, note, writePlate, P, arrow, file, hatch, display } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(1130, 120, 1130, 820));

// ---------------------------------------------------------------- the material: a stack of numbered sources
for (let i = 4; i >= 0; i--) main.push(rect(60 + i * 11, 190 + i * 11, 180, 230, 6));
det.push(writing(84, 236, 136, 7, 22, 4));
lbl.push(mono(60, 160, "THE MATERIAL", { size: 18, ls: 4 }));
lbl.push(mono(60, 496, "s1 TO s12 + GIT FACTS", { size: 16, ls: 1.5 }));
lbl.push(note(60, 530, "plus tables and numbers", { size: 21 }));
lbl.push(note(60, 556, "found in the docs", { size: 21 }));
main.push(arrow(292, 316, 334, 316, 10));

// ---------------------------------------------------------------- Claude
main.push(rect(340, 236, 220, 160, 10));
lbl.push(display(450, 312, "Claude", { anchor: "middle", size: 44 }));
lbl.push(mono(450, 352, "ONE POST AS JSON", { anchor: "middle", size: 14, ls: 2 }));
lbl.push(mono(340, 430, "claude -p --json-schema", { size: 14, ls: 0.3 }));
lbl.push(mono(340, 452, "or the API, one tool call", { size: 14, ls: 0.3 }));
main.push(arrow(562, 316, 596, 316, 9));

// ---------------------------------------------------------------- the check
main.push(path_(`M${P(650, 266)}L${P(700, 316)}L${P(650, 366)}L${P(600, 316)}Z`));
lbl.push(mono(650, 321, "CHECK", { anchor: "middle", size: 13, ls: 1.5 }));
main.push(arrow(702, 316, 742, 316, 9));
det.push(path_(`M${P(650, 366)}L${P(650, 604)}`));
// a figure with no valid source, on its way out
main.push(rect(510, 610, 220, 72, 7));
det.push(writing(530, 636, 150, 2, 22, 7));
lbl.push(mono(730, 714, "A FIGURE WITH NO VALID SOURCE", { anchor: "end", size: 13, ls: 1.2 }));
acc.push(path_(`M${P(500, 660)}L${P(740, 632)}`));
acc.push(path_(`M${P(504, 622)}L${P(736, 676)}`));

// ---------------------------------------------------------------- the post, as JSON (page outline)
main.push(file(748, 150, 362, 560, 0.1));
lbl.push(mono(748, 132, "THE POST", { size: 18, ls: 4 }));

// ---------------------------------------------------------------- right: saved, synced, read
main.push(file(1200, 170, 84, 104, 0.28));
main.push(arrow(1112, 300, 1192, 236, 11));
{
  // Curie: a small cylinder
  const cx = 1330, top = 410, rx = 150, ry = 26, bot = 520;
  let back = "", front = "", base = "";
  for (let i = 0; i <= 28; i++) {
    const a = Math.PI + (i / 28) * Math.PI, b = (i / 28) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  main.push(path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base));
  det.push(hatch(cx + rx - 22, top + 34, 18, bot - top - 34, 6, -60));
}
// the site: a browser window
main.push(rect(1190, 618, 280, 140, 8));
det.push(line(1190, 646, 1470, 646));
det.push(circle(1208, 632, 4), circle(1222, 632, 4), circle(1236, 632, 4));
det.push(writing(1214, 680, 200, 3, 22, 9));

writePlate("write", "Write, then check: Claude writes the post as JSON, figures without a valid source are deleted, and the post is saved to Curie, which the site reads", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const J = (y, k, v) => [mono(768, y, k, { size: 15, ls: 0.3 }), ...(v ? [mono(888, y, v, { size: 15, ls: 0.3 })] : [])];
const groups = {};
groups[1] = {
  w: 2.0,
  items: [
    ...J(192, "title", "Solar Claude"),
    ...J(216, "", "Observatory"),
    ...J(246, "topic", "Simulation & Science"),
    ...J(276, "kind", "Tool"),
    line(768, 296, 1090, 296),
    mono(768, 324, "SLIDES", { size: 14, ls: 3 }),
    ...J(354, "1 cover", "a telescope and..."),
    ...J(382, "2 table", "ten instruments"),
    ...J(410, "3 table", "src s2"),
    ...J(438, "4 numbers", "84.7% · 2% · 16"),
    ...J(462, "", "src s2 · s2 · git"),
    ...J(490, "5 chart", "100 · 0 · 44.4"),
    ...J(514, "", "src s4"),
    ...J(542, "6 timeline", "src git"),
    ...J(570, "7 takeaway", "a question, a..."),
    line(768, 592, 1090, 592),
    ...J(620, "sources", "s1 s2 s4 s10 git"),
  ],
};
groups[2] = {
  w: 1.6,
  items: [
    mono(636, 500, "EVERY FIGURE NEEDS", { anchor: "end", size: 13, ls: 1 }),
    mono(636, 520, "A SOURCE THAT EXISTS;", { anchor: "end", size: 13, ls: 1 }),
    mono(636, 546, "CHART VALUES MUST BE", { anchor: "end", size: 13, ls: 1 }),
    mono(636, 566, "IN THAT SOURCE'S TEXT", { anchor: "end", size: 13, ls: 1 }),
  ],
};
groups[3] = {
  w: 2.2,
  items: [
    mono(1200, 306, "posts/solar-claude.json", { size: 15, ls: 0.5 }),
    path_(`M${P(1242, 320)}L${P(1242, 376)}`),
    path_(`M${P(1234, 366)}L${P(1242, 378)}L${P(1250, 366)}`),
    display(1330, 482, "Curie", { anchor: "middle", size: 40 }),
    mono(1330, 572, "QUIRQ/CURIE ON SPACEHUB", { anchor: "middle", size: 14, ls: 2 }),
    path_(`M${P(1330, 584)}L${P(1330, 608)}`),
    path_(`M${P(1322, 598)}L${P(1330, 610)}L${P(1338, 598)}`),
    mono(1190, 790, "INSTANTS.QUIRQ.DEV READS IT", { size: 14, ls: 2 }),
    note(1190, 818, "view only", { size: 22 }),
  ],
};
groups[4] = { w: 1.6, items: [note(492, 656, "deleted", { anchor: "end", size: 26 })] };
appendKeyed("write", groups);
