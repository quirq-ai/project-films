// meters: TWO METERS. After the whitepaper's Figure 1 (lib/whitepaper.ts:57-63 in the clone):
// the token is the input meter, what the machine drew; the quirq is the output meter, what
// the machine delivered. Tokens stream into an agent and the token gauge reads them; that
// half engraves with the plate. The other half is keyed (K-out, the accent): verified work
// leaves the agent and the quirq gauge reads it, drawn on the word "second".
// The drawing sits in a band (y 500 to 930) under the name in F02.
//
//   node assets/plates/src/meters.mjs

import { line, circle, rect, path_, centreLine, ticks, mono, note, writePlate, P, arrow, file, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y = 660; // the flow line
const AG = { x: 690, y: 592, w: 220, h: 136 };
const GY = 846, GR = 64;

/** A dial: a half ring, eleven ticks, a hub and a needle at `frac` of the sweep. */
function gauge(cx, cy, r, frac) {
  let t = "";
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI - (i / 10) * Math.PI, r1 = r - (i % 5 === 0 ? 15 : 8);
    t += `M${P(cx + r * Math.cos(a), cy - r * Math.sin(a))}L${P(cx + r1 * Math.cos(a), cy - r1 * Math.sin(a))}`;
  }
  const a = Math.PI - frac * Math.PI;
  return {
    ring: path_(`M${P(cx - r, cy)}A${r} ${r} 0 0 1 ${P(cx + r, cy)}`),
    base: line(cx - r - 14, cy, cx + r + 14, cy),
    ticks: path_(t),
    hub: circle(cx, cy, 6),
    needle: path_(`M${P(cx, cy)}L${P(cx + (r - 20) * Math.cos(a), cy - (r - 20) * Math.sin(a))}`),
  };
}

// ---------------------------------------------------------------- construction
con.push(centreLine(130, Y, 1470, Y));
con.push(line(130, 548, 1470, 548));
con.push(ticks(130, 548, 1470, 548, 67, 6, 5, -1));
for (const cx of [420, 1180]) con.push(line(cx, Y + 26, cx, GY - GR - 10));

// ---------------------------------------------------------------- the agent
main.push(rect(AG.x, AG.y, AG.w, AG.h, 16));
det.push(line(AG.x, AG.y + 30, AG.x + AG.w, AG.y + 30));
for (const dx of [20, 36, 52]) det.push(circle(AG.x + dx, AG.y + 15, 4));
det.push(path_(`M${P(AG.x + 44, AG.y + 62)}L${P(AG.x + 64, AG.y + 80)}L${P(AG.x + 44, AG.y + 98)}`));
det.push(line(AG.x + 78, AG.y + 100, AG.x + 124, AG.y + 100));
lbl.push(mono(800, AG.y - 18, "AN AI AGENT", { anchor: "middle", size: 19, ls: 4 }));

// ---------------------------------------------------------------- the input: tokens in
main.push(arrow(150, Y, AG.x - 14, Y, 13));
for (let i = 0; i < 7; i++) det.push(circle(200 + i * 62, Y, 8));
lbl.push(mono(420, Y - 32, "TOKENS IN", { anchor: "middle", size: 19, ls: 4 }));
{
  const g = gauge(420, GY, GR, 0.82);
  main.push(g.ring, g.base);
  det.push(g.ticks, g.hub, g.needle);
}
lbl.push(mono(420, GY + 44, "TOKEN · THE INPUT METER", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(note(420, GY + 78, "what the machine drew", { anchor: "middle", size: 25 }));

lbl.push(mono(800, 524, "AFTER THE WHITEPAPER, FIGURE 1: TWO METERS", { anchor: "middle", size: 15, ls: 3 }));

writePlate("meters", "Two meters: tokens in, verified work out", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the output (keyed, accent)
const out = [];
out.push(arrow(AG.x + AG.w + 14, Y, 1246, Y, 13));
const D = { x: 1262, y: 590, w: 104, h: 140 };
out.push(file(D.x, D.y, D.w, D.h, 0.26));
out.push(writing(D.x + 18, D.y + 46, D.w - 36, 3, 16, 3));
out.push(path_(`M${P(D.x + 30, D.y + 104)}L${P(D.x + 48, D.y + 122)}L${P(D.x + 80, D.y + 88)}`));
{
  const g = gauge(1180, GY, GR, 0.7);
  out.push(g.ring, g.base, g.ticks, g.hub, g.needle);
}
out.push(mono(1086, Y - 32, "VERIFIED WORK OUT", { anchor: "middle", size: 19, ls: 4 }));
out.push(mono(1180, GY + 44, "QUIRQ · THE OUTPUT METER", { anchor: "middle", size: 18, ls: 3 }));
out.push(note(1180, GY + 78, "what the machine delivered", { anchor: "middle", size: 25 }));
appendKeyed("meters", { out: { w: 3.0, items: out } });
