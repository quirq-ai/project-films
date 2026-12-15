// Frame 19: everything hangs on the rule, and the software is the quick part. At the left the
// rule holds container 7 up; in the middle a stopwatch runs to the first transaction, 31 seconds
// after nothing (the article's own phases are marked around the dial, to scale).
import { display, line, mono, path_, r1, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { container, pen } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("watch", "What hangs on the rule, and a stopwatch at 31 seconds", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};

// ------------------------------------------------------------------ the rule holds the container
{
  const x = 90, y = 246;
  G.ropesd = { w: 1.4, items: [p.path(`M${x} 100V${y - 42}`)] };
  G.ruled = { w: 1.3, items: [...solid([p.path(`M${x - 168} ${y}H${x + 168}V${y + 118}H${x - 168}Z`)]), p.path(`M${x - 158} ${y + 10}H${x + 158}V${y + 108}H${x - 158}Z`)] };
  G.rule = { w: 2.8, items: [p.path(`M${x - 168} ${y}H${x + 168}V${y + 118}H${x - 168}Z`), p.path(`M${x - 104} ${y}L${x} ${y - 34}L${x + 104} ${y}`), p.circle(x, y - 42, 9), ...[display(x, y + 60, "2 of 3", { anchor: "middle", size: 62 }), mono(x, y + 94, "MUST SIGN", { anchor: "middle", size: 21, ls: 5, weight: 500 })].map((t) => t.replace("<text ", "<text data-layout-allow-overlap "))] };
  const c = container(x - 178, 640, 0.95);
  G.sling = { w: 2.4, items: [p.path(`M${x} ${y + 118}V${y + 160}`), p.path(`M${x} ${y + 160}L${x - 150} ${640 - 132 * 0.95 - 10}`), p.path(`M${x} ${y + 160}L${x + 172} ${640 - 132 * 0.95 - 18}`), p.circle(x, y + 160, 7)] };
  G.boxd = { w: 1.25, items: [...solid(c.solid), ...c.det] };
  G.box = { w: 2.6, items: [...c.main, ...c.lbl] };
}

// ------------------------------------------------------------------ the stopwatch
{
  const cx = 660, cy = 470, R = 262, q = (r, s) => { const a = ((s / 60) * 360 - 90) * (Math.PI / 180); return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; };
  const ring = (r) => p.circle(cx, cy, r);
  let t5 = "", t1 = "";
  for (let s = 0; s < 60; s++) { const [a, b] = q(R - 22, s), [c, d] = q(R - (s % 5 ? 34 : 46), s); (s % 5 ? (t1 += `M${a} ${b}L${c} ${d}`) : (t5 += `M${a} ${b}L${c} ${d}`)); }
  G.watchd = { w: 1.3, items: [`<circle class="solid" cx="${cx}" cy="${cy}" r="${R}"/>`, ring(R - 12), path_(t1), ring(116), p.path(`M${cx - 20} ${cy - R - 34}V${cy - R - 60}M${cx - 10} ${cy - R - 34}V${cy - R - 60}M${cx} ${cy - R - 34}V${cy - R - 60}M${cx + 10} ${cy - R - 34}V${cy - R - 60}M${cx + 20} ${cy - R - 34}V${cy - R - 60}`)] };
  G.watch = { w: 2.8, items: [ring(R), path_(t5), p.path(`M${cx - 16} ${cy - R - 1}V${cy - R - 34}M${cx + 16} ${cy - R - 34}V${cy - R - 1}`), p.path(`M${cx - 30} ${cy - R - 34}H${cx + 30}V${cy - R - 60}H${cx - 30}Z`), ring(9)] };
  G.dial = { w: 0, items: [["60", 0], ["15", 15], ["30", 30], ["45", 45]].map(([s, v]) => { const [a, b] = q(R - 78, v); return display(a, b + 17, s, { anchor: "middle", size: 50 }); }) };
  // the article's phases, as an arc round the dial; the last one ends at the first transaction
  const ends = [0, 12.9, 13.6, 15.8, 20.3, 28.2, 30.7];
  const arc = (r, s0, s1) => { const n = Math.max(2, Math.ceil((s1 - s0) / 1.5)); let d = ""; for (let i = 0; i <= n; i++) { const [a, b] = q(r, s0 + ((s1 - s0) * i) / n); d += `${i ? "L" : "M"}${a} ${b}`; } return d; };
  G.arc = { w: 13, items: [path_(arc(138, 0, 30.7))] };
  G.seams = { w: 3, items: [path_(ends.slice(1, -1).map((s) => { const [a, b] = q(129, s), [c, d] = q(147, s); return `M${a} ${b}L${c} ${d}`; }).join(""))] };
  G.hand = { w: 5, items: [path_(`M${cx} ${cy + 44}L${cx} ${cy - 147}`)] }; // short of the numerals
}
appendKeyed("watch", G);
