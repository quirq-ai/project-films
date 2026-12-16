// desks: THE THREE LISTENERS, close up. The same three booths as in the shop plate. Keyed groups:
// b1 b2 b3 (the booths), slip env post (the receipt goes into its envelope and is marked sent),
// open shut tape (the box), page rows light pen (the report; the light is what goes out).
//
//   node assets/plates/src/desks.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, path_, place, hatch, writing, mono, disp, ital, rand, r1 } from "./ink.mjs";
import { kettle, pipe } from "./parts.mjs";
import { booth } from "./booth.mjs";
import { D } from "./desks-geo.mjs";

const s = new Sheet("desks", "The three listeners: the receipt, the box and the report");
for (const k of ["b1", "b2", "b3"]) { s.w[k] = 2.4; s.w[k + "x"] = 1.2; }
Object.assign(s.w, { slip: 2, env: 2.4, post: 2.4, open: 2.2, shut: 2.2, kbox: 2, page: 2.4, rows: 1.6, light: 1.8, desk: 2.2, pen: 2 });
s.add("con", line(110, D.floor, 1810, D.floor));

const names = ["THE RECEIPT", "THE BOX", "THE REPORT"];
D.cx.forEach((cx, i) => booth(s, `b${i + 1}`, cx, names[i], D));

// ---------------------------------------------------------------- 1. the receipt, emailed
{
  const x = D.cx[0] + 46, y = D.top, w = 262, h = 166;
  s.put(`<g class="sl1"><rect class="sf" x="${x - 94}" y="${y - h - 92}" width="188" height="188" stroke-width="2.2"/>${mono(x, y - h - 60, "RECEIPT", { a: "middle", size: 18, ls: 4, weight: 600 })}${mono(x - 76, y - h - 28, "1 kettle", { size: 17 })}${mono(x + 76, y - h - 28, "paid", { a: "end", size: 17 })}<path d="M${x - 76} ${y - h - 46}H${x + 76}M${x - 76} ${y - h - 14}H${x + 76}" stroke-width="1.3"/></g>`, "slip");
  s.put(`<path class="sf" d="M${x - w / 2} ${y - h}L${x} ${y - h + 92}L${x + w / 2} ${y - h}V${y}H${x - w / 2}Z"/><path d="M${x - w / 2} ${y}L${x - 24} ${y - h + 76}M${x + w / 2} ${y}L${x + 24} ${y - h + 76}" stroke-width="1.6"/>`, "env");
  // the postmark: sent
  const mx = x + 74, my = y - 44;
  s.put(`<circle class="af" cx="${mx}" cy="${my}" r="33"/><circle class="a" cx="${mx}" cy="${my}" r="26" stroke-width="1.6"/>${mono(mx, my + 10, "@", { a: "middle", size: 32, weight: 600, cls: "ta" })}`, "post");
}
// ---------------------------------------------------------------- 2. the box, packed
{
  const x = D.cx[1] + 40, y = D.top, w = 250, h = 168, d = 44;
  const X0 = x - w / 2, X1 = x + w / 2, Y = y - h;
  // the kettle, going in
  const k = new Sheet("k", "k"); kettle(k, x + 4, Y + 12, 1.02, { m: "a", d: "a", w: 2.6, dw: 1.3 });
  const kd = k.items.map((it) => `<path class="a"${it.w ? ` stroke-width="${it.w}"` : ""} d="${it.sh.map((q) => "M" + q.pts.map((p) => p.map(r1).join(",")).join("L") + (q.closed ? "Z" : "")).join("")}"/>`).join("");
  s.put(`<path class="sf" d="M${X0} ${Y}L${X0 + 30} ${Y - d}H${X1 + 30}L${X1} ${Y}Z"/><path d="M${X0 + 30} ${Y - d}V${Y - 4}M${X0 + 30} ${Y - d}L${X0 - 34} ${Y - d - 34}L${X0 - 66} ${Y - 30}L${X0} ${Y}" class="sf"/><path class="sf" d="M${X1 + 30} ${Y - d}L${X1 + 92} ${Y - d - 18}L${X1 + 64} ${Y + 18}L${X1} ${Y}"/>`, "open");
  s.put(`<g class="kb">${kd}</g>`, "kbox");
  s.put(`<path class="sf" d="M${X0} ${Y}H${X1}V${y}H${X0}Z"/><path class="sf" d="M${X1} ${Y}L${X1 + 30} ${Y - d}V${y - d}L${X1} ${y}Z"/>`, "box");
  s.add("box", hatch(poly([[X1, Y], [X1 + 30, Y - d], [X1 + 30, y - d], [X1, y]], true), 8, -62), { w: 1.2 });
  s.put(`<path d="M${X0 + 24} ${y - 34}V${y - 60}M${X0 + 16} ${y - 52}L${X0 + 24} ${y - 61}L${X0 + 32} ${y - 52}M${X0 + 48} ${y - 34}V${y - 60}M${X0 + 40} ${y - 52}L${X0 + 48} ${y - 61}L${X0 + 56} ${y - 52}M${X0 + 14} ${y - 28}H${X0 + 58}" stroke-width="1.8"/>`, "box");
  s.put(`<path class="sf" d="M${X0} ${Y}L${X0 + 30} ${Y - d}H${X1 + 30}L${X1} ${Y}Z"/><path class="af" d="M${x - 16} ${Y}L${x + 14} ${Y - d}H${x + 40}L${x + 10} ${Y}Z"/><path class="af" d="M${x - 16} ${Y}H${x + 10}V${Y + 46}L${x - 3} ${Y + 40}L${x - 16} ${Y + 46}Z"/>`, "shut");
}
// ---------------------------------------------------------------- 3. the report, and its lamp
{
  const x = D.cx[2], y = D.top, w = 214, h = 300, X0 = x - 46, Y0 = y - h - 8;
  s.put(`<path class="sf" d="M${X0} ${Y0}H${X0 + w}V${y - 8}H${X0}Z"/><path d="M${X0 - 12} ${y - 8}H${X0 + w + 12}V${y}H${X0 - 12}Z" class="sf"/>${disp(X0 + w / 2, Y0 + 46, "Daily report", { a: "middle", size: 35 })}<path d="M${X0 + 22} ${Y0 + 62}H${X0 + w - 22}" stroke-width="1.4"/>`, "page");
  for (let r = 0; r < 6; r++) {
    const yy = Y0 + 96 + r * 33, L = r === 5 ? 54 : 108 + rand(r, 3) * 30;
    s.put(`<path class="rw" d="M${X0 + 24} ${yy}H${r1(X0 + 24 + L)}${r < 5 ? `M${X0 + w - 50} ${yy}H${X0 + w - 24}` : ""}"/>`, "rows");
  }
  // an arm lamp, leaning over the page
  const lx = X0 + w + 30, up = 34;
  s.put(`<path class="sf" d="M${lx - 30} ${y}C${lx - 30} ${y - 14} ${lx + 30} ${y - 14} ${lx + 30} ${y}Z"/><path d="M${lx - 3} ${y - 12}L${lx + 10} ${y - 180}M${lx + 4} ${y - 12}L${lx + 17} ${y - 180}M${lx + 10} ${y - 186}L${lx - 60} ${y - 356 - up}M${lx + 18} ${y - 190}L${lx - 52} ${y - 358 - up}"/><circle class="sf" cx="${lx + 14}" cy="${y - 184}" r="9"/><path class="sf" d="M${lx - 70} ${y - 366 - up}L${lx - 40} ${y - 378 - up}L${lx - 34} ${y - 352 - up}L${lx - 60} ${y - 318 - up}L${lx - 112} ${y - 344 - up}L${lx - 86} ${y - 372 - up}Z"/>`, "lamp");
  const ray = (a, r0, r1_) => `<path class="a" d="M${r1(lx - 88 + r0 * Math.cos(a))} ${r1(y - 326 - up + r0 * Math.sin(a))}L${r1(lx - 88 + r1_ * Math.cos(a))} ${r1(y - 326 - up + r1_ * Math.sin(a))}"/>`;
  s.put([1.5, 1.78, 2.06, 2.34, 2.62, 2.9].map((a, i) => ray(a, 14, [38, 44, 50, 62, 72, 84][i])), "light");
  s.put(`<g class="pn"><path class="sf" d="M${X0 + 92} ${Y0 + 254}L${X0 + 100} ${Y0 + 232}L${X0 + 168} ${Y0 + 168}L${X0 + 184} ${Y0 + 184}L${X0 + 114} ${Y0 + 247}Z"/><path d="M${X0 + 100} ${Y0 + 232}L${X0 + 114} ${Y0 + 247}M${X0 + 158} ${Y0 + 178}L${X0 + 174} ${Y0 + 194}" stroke-width="1.5"/></g>`, "pen");
}
s.save();
