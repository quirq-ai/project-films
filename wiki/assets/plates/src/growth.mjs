// growth: REPOSITORIES IN EACH SNAPSHOT. The repository count of every bot snapshot, read
// from .quirq-wiki-manifest.json at each of the 66 "[wiki-bot] regenerate org wiki snapshot"
// commits (FACTS.md): 12 on 3 Oct 2026 to 57 on 9 Dec 2026. One thin rule per snapshot day
// (the two days without one, 12 Nov and 1 Dec, stay empty) and the count as a step line.
// The chart sits in the right half of the sheet; FIG. 4 mounts the article's history beside it.
// K-1 (the rules and the line) is revealed left to right by the scene through a clip;
// K-2 marks the first snapshot, K-3 the last.
//
//   node assets/plates/src/growth.mjs

import { line, circle, path_, P, mono, note, writePlate, ticks } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// day index from 3 Oct 2026 -> repositories in that day's snapshot (null: no snapshot)
const SNAP = { "10-03": 12, "10-04": 13, "10-05": 28, "10-06": 29, "10-07": 32, "10-08": 32, "10-09": 33, "10-10": 33, "10-11": 33, "10-12": 33, "10-13": 33, "10-14": 34, "10-15": 35, "10-16": 36, "10-17": 36, "10-18": 37, "10-19": 38, "10-20": 38, "10-21": 38, "10-22": 39, "10-23": 40, "10-24": 42, "10-25": 42, "10-26": 42, "10-27": 42, "10-28": 43, "10-29": 44, "10-30": 44, "10-31": 45, "11-01": 45, "11-02": 45, "11-03": 45, "11-04": 45, "11-05": 45, "11-06": 45, "11-07": 46, "11-08": 46, "11-09": 46, "11-10": 46, "11-11": 46, "11-13": 48, "11-14": 50, "11-15": 50, "11-16": 50, "11-17": 50, "11-18": 50, "11-19": 50, "11-20": 50, "11-21": 51, "11-22": 51, "11-23": 51, "11-24": 51, "11-25": 51, "11-26": 51, "11-27": 53, "11-28": 53, "11-29": 53, "11-30": 53, "12-02": 53, "12-03": 54, "12-04": 54, "12-05": 55, "12-06": 55, "12-07": 55, "12-08": 56, "12-09": 57 };
const days = [];
for (let d = new Date(Date.UTC(2026, 9, 3)); d <= new Date(Date.UTC(2026, 11, 9)); d.setUTCDate(d.getUTCDate() + 1)) {
  const k = `${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
  days.push(SNAP[k] ?? null);
}
if (days.length !== 68 || Object.keys(SNAP).length !== 66) throw new Error("expected 68 days and 66 snapshots");

// chart frame (plate units)
const X0 = 900, X1 = 1520, Y0 = 760, Y60 = 214;
const X = (d) => X0 + (d / 67) * (X1 - X0);
const Y = (v) => Y0 - (v / 60) * (Y0 - Y60);

// ---------------------------------------------------------------- construction: grid and axes
for (let v = 10; v <= 60; v += 10) con.push(line(X0, Y(v), X1 + 16, Y(v)));
con.push(ticks(X0, Y0, X1, Y0, 67, 6, 1000, 1));
main.push(line(X0 - 10, Y0, X1 + 22, Y0));
main.push(line(X0, Y0 + 10, X0, Y60 - 26));
for (const v of [0, 20, 40, 60]) lbl.push(mono(X0 - 18, Y(v) + 6, String(v), { anchor: "end", size: 17, ls: 1 }));
// month marks: 1 Nov is day 29, 1 Dec is day 59
for (const [d, s] of [[0, "3 OCT"], [29, "1 NOV"], [59, ""], [67, "9 DEC"]]) {
  det.push(line(X(d), Y0, X(d), Y0 + 16));
  if (s) lbl.push(mono(X(d), Y0 + 42, s, { anchor: d === 67 ? "end" : d === 0 ? "start" : "middle", size: 17, ls: 2 }));
}
lbl.push(mono(X0, 150, "REPOSITORIES IN EACH SNAPSHOT", { size: 19, ls: 3, weight: 600 }));
lbl.push(mono(X0, 178, "66 BOT SNAPSHOTS · 3 OCT TO 9 DEC 2026", { size: 15, ls: 2 }));

writePlate("growth", "Repositories in each bot snapshot, 3 Oct to 9 Dec 2026", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the data, revealed by a clip
let comb = "", step = "";
days.forEach((v, d) => {
  if (v != null) comb += `M${P(X(d), Y0)}L${P(X(d), Y(v))}`;
});
let prev = days[0];
step = `M${P(X(0), Y(prev))}`;
for (let d = 1; d < days.length; d++) {
  const v = days[d] ?? prev;
  step += `L${P(X(d), Y(prev))}`;
  if (v !== prev) step += `L${P(X(d), Y(v))}`;
  prev = v;
}
const clip = `<clipPath id="growth-clip"><rect id="growth-cliprect" x="${X0 - 14}" y="${Y60 - 60}" width="${X1 - X0 + 40}" height="${Y0 - Y60 + 80}"/></clipPath>`;
appendKeyed("growth", {
  1: { w: 2.2, items: [clip, `<g clip-path="url(#growth-clip)"><path class="g-comb" stroke-width="1.6" d="${comb}"/><path class="g-step" stroke-width="3.4" d="${step}"/></g>`] },
  2: { w: 2.4, items: [circle(X(0), Y(12), 7), mono(X(0) - 16, Y(12) + 8, "12", { anchor: "end", size: 22, ls: 1, weight: 600 })] },
  3: {
    w: 2.4,
    items: [
      circle(X(67), Y(57), 9),
      path_(`M${P(X(67), Y(57) - 18)}L${P(X(67), Y(57) - 52)}`),
      mono(X(67), Y(57) - 64, "57", { anchor: "middle", size: 28, ls: 1, weight: 600 }),
    ],
  },
});
