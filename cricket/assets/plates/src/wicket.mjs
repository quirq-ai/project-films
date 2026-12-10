// wicket: STUMPS AND BAILS ARE RIGID BODIES. Seen from the bowler: three stumps of 0.65 kg
// and two bails of 0.012 kg, each a RigidBody3D (pck:scripts/wicket.gd:8, :9, :31 to :57),
// to scale (stump 0.711 m tall, radius 0.018 m, wicket 0.2286 m wide, geo.gd:15 to :17), with
// a 3x detail of one bail moved 3 cm. The wicket counts as broken when a bail moves more than
// 0.03 m or turns about 20 degrees, or a stump leans about 10 degrees (wicket.gd:124 to :135);
// then the batter is out, bowled (match.gd:419 to :420). Bails drawn a little short so the
// grooves read.
//
//   node assets/plates/src/wicket.mjs

import { line, rect, path_, arrow, dimLine, leader, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const stumps = { tone: "main", items: [], texts: [] }, bails = { tone: "main", items: [], texts: [] };
const shift = { tone: "main", items: [], texts: [] }, rule = { tone: "main", items: [], texts: [] };
const verdict = { tone: "acc", w: 3.4, items: [], texts: [] };

const k = 520 / 0.711; // px per metre
const cx = 560, ground = 830, top = ground - 0.711 * k;
const half = 0.2286 / 2 - 0.018, r = 0.018 * k;
const xs = [cx - half * k, cx, cx + half * k];
con.push(line(330, ground, 820, ground));
for (let i = 0; i < 8; i++) det.push(line(350 + i * 64, ground + 6, 330 + i * 64, ground + 26));
for (const x of xs) main.push(rect(x - r, top, 2 * r, 0.711 * k, 4));
const bh = 14, bw = xs[1] - xs[0] - 6;
const bl = [xs[0] + 3, top - bh], br = [xs[1] + 3, top - bh];
main.push(rect(bl[0], bl[1], bw, bh, 6), rect(br[0], br[1], bw, bh, 6));
con.push(dimLine(400, top, 400, ground));
lbl.push(mono(386, (top + ground) / 2, "0.711 m", { anchor: "end", size: 20, ls: 3 }));
lbl.push(mono(330, 130, "THE WICKET, SEEN FROM THE BOWLER · TO SCALE", { size: 22, ls: 4 }));

stumps.items.push(leader(xs[2] + r + 4, top + 330, 780, 760, 0)[0]);
stumps.texts.push(note(792, 768, "3 stumps, 0.65 kg each", { size: 30 }));
bails.items.push(leader(bl[0] + 10, bl[1] - 4, 470, 230, 0)[0]);
bails.texts.push(note(458, 238, "2 bails, 0.012 kg each", { size: 30, anchor: "end" }));
bails.texts.push(mono(458, 276, "EACH ITS OWN RIGID BODY", { size: 18, ls: 3, anchor: "end" }));

// detail, 3x: the middle and right stump tops, a bail at rest and moved 3 cm
const m = 3 * k, B = { x: 790, y: 190, w: 360, h: 230 };
con.push(rect(B.x, B.y, B.w, B.h, 6));
lbl.push(mono(B.x, B.y - 14, "DETAIL · 3X", { size: 18, ls: 3 }));
con.push(path_(`M${P(br[0] + bw - 4, br[1] + 2)}L${P(B.x, B.y + 150)}`));
const sw = 2 * 0.018 * m, gap = half * m, c1 = B.x + 85, c2 = c1 + gap;
det.push(path_(`M${P(c1 - sw / 2, B.y + B.h)}V${P(0, B.y + 140).split(",")[1]}H${(c1 + sw / 2).toFixed(1)}V${B.y + B.h}`));
det.push(path_(`M${P(c2 - sw / 2, B.y + B.h)}V${B.y + 140}H${(c2 + sw / 2).toFixed(1)}V${B.y + B.h}`));
const rb = { x: c1 + 6, y: B.y + 140 - 0.014 * m, w: gap - 12, h: 0.014 * m };
main.push(rect(rb.x, rb.y, rb.w, rb.h, 10));
const dx = 0.03 * m * Math.cos(Math.PI / 6), dy = -0.03 * m * Math.sin(Math.PI / 6);
shift.items.push(rect(rb.x + dx, rb.y + dy, rb.w, rb.h, 10));
shift.items.push(arrow(rb.x + rb.w * 0.5, rb.y + rb.h * 0.5, rb.x + rb.w * 0.5 + dx, rb.y + rb.h * 0.5 + dy, 9));
shift.texts.push(note(B.x + B.w + 18, B.y + 96, "moves 3 cm", { size: 30 }));

// the rule
rule.texts.push(mono(1100, 500, "BROKEN WHEN", { size: 20, ls: 4 }));
rule.texts.push(note(1100, 550, "a bail moves more than 3 cm,", { size: 30 }));
rule.texts.push(note(1100, 592, "or turns about 20°,", { size: 30 }));
rule.texts.push(note(1100, 634, "or a stump leans about 10°", { size: 30 }));
rule.items.push(line(1100, 664, 1500, 664));
verdict.items.push(rect(1100, 690, 300, 56, 8));
verdict.texts.push(mono(1250, 726, "OUT · BOWLED", { anchor: "middle", size: 24, ls: 5, weight: 600 }));

writePlate("wicket", "Stumps and bails are rigid bodies; a bail that moves 3 cm breaks the wicket", { con, main, det, acc, lbl });
appendKeyed("wicket", { stumps, bails, shift, rule, verdict });
