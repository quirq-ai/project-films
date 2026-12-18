// call: ONE MADE-UP CALL. Maya's laptop on the left (she records), Theo's on the right (the
// other side), the call between them with its topic, and the EXAMPLE stamp: both people and
// the call are invented (FACTS.md "The made-up call"). The layers hold only the guides; each
// part is a keyed group the scene draws on its word: maya, theo, call, ex.
//
//   node assets/plates/src/call.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
con.push(centreLine(360, 230, 360, 700), centreLine(1240, 230, 1240, 700), centreLine(120, 586, 1480, 586));
con.push(ticks(160, 120, 1440, 120, 32, 6, 4));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
writePlate("call", "One made-up call: Maya and Theo", { con, main, det, acc, lbl });

/** A laptop centred on x: the lid with a browser window in it, and the deck. */
function laptop(x, wave) {
  const items = [
    rect(x - 190, 330, 380, 250, 14),
    rect(x - 170, 350, 340, 212, 6),
    path_(`M${P(x - 222, 580)}L${P(x + 222, 580)}L${P(x + 250, 614)}L${P(x - 250, 614)}Z`),
    line(x - 60, 597, x + 60, 597),
    line(x - 170, 380, x + 170, 380),
    rect(x - 150, 358, 92, 16, 5),
    circle(x + 140, 366, 4), circle(x + 124, 366, 4),
    writing(x - 140, 410, 150, 3, 22, x),
  ];
  // a little sound mark in the window: the voice on this side
  for (let i = 0; i < 9; i++) {
    const h = 10 + 26 * Math.abs(Math.sin(i * 1.7 + x));
    items.push(line(x + 30 + i * 14, 520 - (wave ? h : h * 0.5), x + 30 + i * 14, 520 + (wave ? h * 0.35 : h * 0.5)));
  }
  return items;
}
/** A microphone standing beside a laptop. */
const mic = (x) => [
  rect(x - 18, 470, 36, 74, 18),
  path_(`M${P(x - 32, 512)}Q${P(x - 32, 566)} ${P(x, 566)}Q${P(x + 32, 566)} ${P(x + 32, 512)}`),
  line(x, 566, x, 596), line(x - 24, 596, x + 24, 596),
  line(x - 8, 492, x + 8, 492), line(x - 8, 506, x + 8, 506), line(x - 8, 520, x + 8, 520),
];
/** Sound arcs leaving a point, opening to one side. */
const arcs = (x, y, dir) => [1, 2, 3].map((i) => {
  const r = 18 + i * 16;
  return path_(`M${P(x, y - r)}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${P(x, y + r)}`);
});

appendKeyed("call", {
  maya: { w: 2.6, items: [...laptop(360, true), ...mic(620), mono(360, 676, "MAYA", { anchor: "middle", size: 30, ls: 6, weight: 600 }), note(360, 716, "records the call", { anchor: "middle", size: 30 })] },
  theo: { w: 2.6, items: [...laptop(1240, false), mono(1240, 676, "THEO", { anchor: "middle", size: 30, ls: 6, weight: 600 }), note(1240, 716, "the other side", { anchor: "middle", size: 30 })] },
  call: {
    w: 2.4,
    items: [
      path_(`M${P(590, 300)}Q${P(800, 170)} ${P(1010, 300)}`),
      ...arcs(560, 330, 1), ...arcs(1040, 330, -1),
      note(800, 196, "Saturday's garden cleanup", { anchor: "middle", size: 34 }),
    ],
  },
  ex: {
    w: 3.0,
    items: [rect(560, 760, 480, 64, 8), mono(800, 802, "EXAMPLE · A MADE-UP CALL", { anchor: "middle", size: 24, ls: 4, weight: 600 })],
  },
});
