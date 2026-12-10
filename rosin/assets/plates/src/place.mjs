// place: A NOTE BECOMES A PLACE (FIG. 3). How Rosin turns a note into a string, a place on it
// and a finger, from its own code (FACTS.md, "From note to finger"): the A string drawn to
// scale from nut to bridge, a stop for each half step at 1 - 2^(-steps/12) of the way (the
// app's l()), each taking about 6% off what is left (its info card); the fingers its g() gives
// (first position for 1 to 7 steps: L1 1 L2 H2 3 H3 4; third position for 8 to 10: 3 H3 4;
// then fifth to seventh); and how its _() picks the string: a cost for every string that can
// play the note, lowest wins.
//
// The string, the nut, the bridge, the rule and the string table engrave first. Keyed groups
// the scene draws on its words: K-b (the B from the chart, 11%, at the start), K-step ("half
// step", "six percent"), K-first ("first position"), K-third ("third"), K-high (just after).
//
//   node assets/plates/src/place.mjs

import { W, line, circle, rect, path_, register, mono, note, display, dimLine, ticks, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const NUT = 120, BRIDGE = 1480, Y = 400, L = BRIDGE - NUT;
const frac = (s) => 1 - 2 ** (-s / 12);
const X = (s) => NUT + L * frac(s);

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));
con.push(line(NUT, Y + 150, BRIDGE, Y + 150));
con.push(ticks(NUT, Y + 150, BRIDGE, Y + 150, 20, 5, 5, -1));
for (const p of [0, 0.25, 0.5, 0.75, 1]) lbl.push(mono(NUT + L * p, Y + 180, `${p * 100}%`, { anchor: "middle", size: 16, ls: 1 }));

// ---------------------------------------------------------------- the string, nut and bridge
main.push(line(NUT, Y, BRIDGE, Y));
main.push(rect(NUT - 14, Y - 34, 14, 68, 2)); // nut
main.push(path_(`M${P(BRIDGE - 22, Y + 36)}L${P(BRIDGE - 10, Y - 34)}L${P(BRIDGE + 10, Y - 34)}L${P(BRIDGE + 22, Y + 36)}Z`)); // bridge
lbl.push(mono(NUT - 7, Y - 50, "NUT", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(mono(BRIDGE, Y + 72, "BRIDGE", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(mono(1230, Y - 14, "A STRING", { anchor: "middle", size: 18, ls: 3 }));

// the rule, top left
lbl.push(mono(NUT, 150, "A STOP, MEASURED FROM THE NUT:", { size: 19, ls: 2 }));
lbl.push(`<text x="${NUT}" y="222" font-size="56" class="display" font-family="Instrument Serif, serif" fill="currentColor">1 - 2<tspan dy="-24" font-size="34">-steps / 12</tspan></text>`);
lbl.push(note(NUT + 360, 220, "of the string, for a note that many half steps up", { size: 28 }));

// which string: the table, bottom
const TY = 660;
lbl.push(mono(NUT, TY, "WHICH STRING: EVERY STRING THAT CAN PLAY THE NOTE GETS A COST, AND THE LOWEST WINS", { size: 18, ls: 1.5 }));
det.push(line(NUT, TY + 18, BRIDGE, TY + 18));
const rows = [
  ["0 TO 7 STEPS UP (FIRST POSITION)", "0"],
  ["7 STEPS, WHERE THE NEXT OPEN STRING SOUNDS THE SAME", "+2.5"],
  ["8 TO 17 STEPS UP", "10 + STEPS"],
  ["THE STRING THE LAST NOTE WAS ON", "-2"],
];
rows.forEach(([a, b], i) => {
  lbl.push(mono(NUT, TY + 54 + i * 34, a, { size: 18, ls: 1 }));
  lbl.push(mono(860, TY + 54 + i * 34, b, { anchor: "end", size: 18, ls: 1 }));
});
// the B, worked
const ex = [["G", "16 STEPS", "26"], ["D", "9 STEPS", "19"], ["A", "2 STEPS", "0"]];
lbl.push(mono(960, TY + 54, "B4, THE NOTE FROM THE CHART:", { size: 18, ls: 1 }));
ex.forEach(([s, st, c], i) => {
  lbl.push(mono(960, TY + 88 + i * 34, `${s} STRING`, { size: 18, ls: 1 }));
  lbl.push(mono(1180, TY + 88 + i * 34, st, { size: 18, ls: 1 }));
  lbl.push(mono(BRIDGE, TY + 88 + i * 34, c, { anchor: "end", size: 18, ls: 1 }));
});
det.push(line(940, TY + 36, 940, TY + 168));

writePlate("place", "A note becomes a place: half steps along the A string, first and third position, and which string", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};

// K-b: the B from the chart, 2 steps up the A string, 11% of the way, first finger
{
  const x = X(2);
  groups.b = {
    w: 3.2,
    items: [
      `<g stroke-width="3.2">${circle(x, Y, 17)}</g>`,
      `<g stroke-width="1.6">${dimLine(NUT, Y - 84, x, Y - 84)}${path_(`M${P(x, Y - 84)}L${P(x, Y - 19)}`)}</g>`,
      mono((NUT + x) / 2, Y - 94, "11%", { anchor: "middle", size: 19, ls: 1 }),
      mono(x + 14, Y - 78, "B", { size: 20, ls: 1 }),
    ],
  };
}

// K-step: a stop for every half step, each about 6% off what is left
{
  const items = [];
  let d = "";
  for (let s = 1; s <= 17; s++) if (s !== 2) d += `M${P(X(s), Y - 12)}L${P(X(s), Y + 12)}`;
  items.push(`<g stroke-width="2">${path_(d)}</g>`);
  for (const [s, n] of [[0, "A"], [5, "D"], [7, "E"], [12, "A"]]) items.push(mono(X(s) + (s === 0 ? 22 : 0), Y - 22, n, { anchor: "middle", size: 18, ls: 0 }));
  // the 6%: the gap between two stops, magnified in words
  items.push(`<g stroke-width="1.4">${dimLine(X(12), Y - 96, BRIDGE, Y - 96)}${dimLine(X(13), Y - 64, BRIDGE, Y - 64)}</g>`);
  items.push(mono(X(12) - 12, Y - 90, "12 STEPS UP, HALF IS LEFT", { anchor: "end", size: 17, ls: 1.5 }));
  items.push(mono(X(13) - 12, Y - 58, "ONE STEP MORE: ABOUT 6% LESS", { anchor: "end", size: 17, ls: 1.5 }));
  groups.step = { w: 2, items };
}

// K-first: first position, 1 to 7 steps, fingers L1 1 L2 H2 3 H3 4
{
  const items = [];
  const F = ["L1", "1", "L2", "H2", "3", "H3", "4"];
  F.forEach((f, i) => items.push(mono(X(i + 1), Y + 44, f, { anchor: "middle", size: 18, ls: 0 })));
  items.push(`<g stroke-width="2.4">${path_(`M${P(X(1) - 14, Y + 60)}L${P(X(1) - 14, Y + 70)}L${P(X(7) + 14, Y + 70)}L${P(X(7) + 14, Y + 60)}`)}</g>`);
  items.push(mono((X(1) + X(7)) / 2, Y + 96, "FIRST POSITION", { anchor: "middle", size: 18, ls: 3 }));
  groups.first = { w: 2.4, items };
}

// K-third: third position, 8 to 10 steps, fingers 3 H3 4
{
  const items = [];
  ["3", "H3", "4"].forEach((f, i) => items.push(mono(X(i + 8), Y + 44, f, { anchor: "middle", size: 18, ls: 0 })));
  items.push(`<g stroke-width="2.4">${path_(`M${P(X(8) - 14, Y + 60)}L${P(X(8) - 14, Y + 70)}L${P(X(10) + 14, Y + 70)}L${P(X(10) + 14, Y + 60)}`)}</g>`);
  items.push(mono((X(8) + X(10)) / 2, Y + 96, "THIRD", { anchor: "middle", size: 18, ls: 3 }));
  groups.third = { w: 2.4, items };
}

// K-high: higher still, fifth to seventh position
{
  const items = [];
  ["H2", "3", "H3", "4", "4", "H3", "4"].forEach((f, i) => items.push(mono(X(i + 11), Y + 44, f, { anchor: "middle", size: 15, ls: 0 })));
  items.push(`<g stroke-width="1.6">${path_(`M${P(X(11) - 12, Y + 60)}L${P(X(11) - 12, Y + 70)}L${P(X(17) + 12, Y + 70)}L${P(X(17) + 12, Y + 60)}`)}</g>`);
  items.push(mono((X(11) + X(17)) / 2, Y + 96, "5TH TO 7TH", { anchor: "middle", size: 16, ls: 2 }));
  groups.high = { w: 1.6, items };
}

appendKeyed("place", groups);
