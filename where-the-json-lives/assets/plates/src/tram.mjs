// tram: THE TRAM, FROM INSIDE. Windows with the street going by, the rail the umbrella hangs on,
// straps, seats, and the line's number: the whole width of the picture, with nobody in it. Scene 01
// closes it down to its first window (x 62 to 968). Painted back to front: shell, street (cut by the
// windows, so that it can move), rain, four (the number), seat, rail.
//
//   node assets/plates/src/tram.mjs

import { Art, Sheet, line, rect, rrect, circ, hatch, path_, disp } from "./ink.mjs";
import { houses, lamp, rain } from "./street.mjs";

const s = new Sheet("tram", "Inside tram four");
Object.assign(s.w, { street: 1.5, rain: 1.2, four: 2, seat: 2.4, rail: 2 });
const X0 = 62, X1 = 1857, PITCH = 702, W = [150, 362, 660, 290]; // the first window; the others follow
const wins = [0, 1, 2].map((i) => W[0] + i * PITCH);

// ---------------------------------------------------------------- the shell
s.add("main", [line(X0, 204, X1, 204), line(X0, 870, X1, 870)], { w: 2.6 });
s.add("det", [212, 862, 292, 298].map((y) => line(X0, y, X1, y)));
s.add("det", Array.from({ length: 60 }, (_, i) => circ(78 + i * 30, 285, 1.4)), { w: 1 });
const cutR = rect(X0, 0, X1 - X0, 1080); // the last window runs on past the edge
const keep = (sh) => sh.flatMap((q) => (q.pts.some(([x]) => x > X1) ? [{ pts: q.pts.filter(([x]) => x <= X1), closed: false }] : [q]));
for (const x of wins) {
  s.add("main", keep([rrect(x - 14, W[1] - 12, W[2] + 28, W[3] + 26, 36)]), { w: 2 });
  s.add("main", keep([rrect(x, W[1], W[2], W[3], 26)]), { w: 2.4 });
  s.add("det", keep([rrect(x - 7, W[1] - 6, W[2] + 14, W[3] + 13, 31)]));
  const m = x + W[2] * 0.62;
  if (m < X1) s.add("main", [line(m, W[1], m, W[1] + W[3]), line(m + 7, W[1], m + 7, W[1] + W[3])], { w: 1.8 });
}
// the wall under the windows: boards
s.add("main", line(X0, 690, X1, 690), { w: 1.6 });
s.add("det", [line(X0, 697, X1, 697), ...Array.from({ length: 37 }, (_, i) => line(86 + i * 48, 697, 86 + i * 48, 820))], { w: 1 });
s.add("main", line(X0, 820, X1, 820), { w: 1.8 });
s.add("det", [line(X0, 834, X1, 834), line(X0, 848, X1, 848)], { w: 1 });

// ---------------------------------------------------------------- outside: one street for all the windows
s.put(`<defs><clipPath id="tw">${wins.map((x) => `<rect x="${x + 2}" y="${W[1] + 2}" width="${Math.min(W[2] - 4, X1 - x - 2)}" height="${W[3] - 4}" rx="25"/>`).join("")}</clipPath></defs>`, "street");
s.put(`<g clip-path="url(#tw)"><g class="mv">${houses(110, 622, 22, 1.05, 6)}${[560, 1180, 1800, 2420].map((x) => lamp(x, 626, 1.25)).join("")}</g><path stroke-width="1.6" d="M${X0} 624H${X1}M${X0} 637H${X1}"/></g>`, "street");
s.put(`<g clip-path="url(#tw)"><g class="fall">${rain(60, 362, 1800, 300, 640)}</g></g>`, "rain");

// ---------------------------------------------------------------- the number of the line, and its stops
s.put(`<path class="sf" stroke-width="2" d="M96 220H190V278H96Z"/>`, "four");
s.put(disp(143, 270, "4", { a: "middle", size: 62 }), "four");
s.put(`<path stroke-width="1.6" d="M232 250H1820"/>${Array.from({ length: 20 }, (_, i) => `<circle class="${i === 5 ? "dkk" : "sf"}" stroke-width="1.6" cx="${252 + i * 80}" cy="250" r="${i === 5 ? 7 : 5.5}"/>`).join("")}`, "four");

// ---------------------------------------------------------------- the seats, in front of the windows
for (const bx of [530, 1232]) {
  const a = new Art(), bw = 320, ty = 618;
  a.add("bf", path_(`M${bx} 752L${bx} ${ty + 32}C${bx} ${ty + 10} ${bx + 14} ${ty} ${bx + 34} ${ty}L${bx + bw - 34} ${ty}C${bx + bw - 14} ${ty} ${bx + bw} ${ty + 10} ${bx + bw} ${ty + 32}L${bx + bw} 752Z`), { w: 2.4 });
  a.add("d2", path_(`M${bx + 12} 750L${bx + 12} ${ty + 36}C${bx + 12} ${ty + 18} ${bx + 22} ${ty + 12} ${bx + 36} ${ty + 12}L${bx + bw - 36} ${ty + 12}C${bx + bw - 22} ${ty + 12} ${bx + bw - 12} ${ty + 18} ${bx + bw - 12} ${ty + 36}L${bx + bw - 12} 750`), { w: 1.2 });
  for (let r = 0; r < 3; r++) a.add("d2", Array.from({ length: 7 }, (_, c) => circ(bx + 34 + c * 38 + (r % 2) * 19, ty + 36 + r * 34, 2.3)), { w: 1.1 });
  a.add("d2", hatch(rect(bx + bw - 58, ty + 18, 44, 112), 8, -50), { w: 1 });
  for (const x of [bx + 18, bx + bw - 34]) { a.add("bf", rect(x, 788, 16, 74), { w: 2 }); a.add("d2", line(x + 5, 794, x + 5, 858), { w: 1.1 }); }
  a.add("bf", rect(bx + 34, 818, bw - 68, 8), { w: 1.6 });
  a.add("bf", rrect(bx - 10, 752, bw + 20, 38, 12), { w: 2.4 });
  a.add("d2", [line(bx + 4, 765, bx + bw - 4, 765), line(bx + 8, 777, bx + bw - 8, 777)], { w: 1.2 });
  s.put(a.svg(), "seat");
}

// ---------------------------------------------------------------- the rail, with its straps
const ry = 318;
s.put(`<path class="bg" d="M${X0} ${ry - 7}H${X1}V${ry + 7}H${X0}Z"/><path d="M${X0} ${ry - 7}H${X1}M${X0} ${ry + 7}H${X1}"/><path stroke-width="1.1" class="d2" d="M${X0} ${ry + 2}H${X1}M${X0 + 20} ${ry - 3}H${X1 - 60}"/>`, "rail");
for (const x of [92, 831, 1533]) s.put(`<path class="bf" d="M${x - 8} 298H${x + 8}V${ry - 12}H${x + 14}V${ry + 12}H${x - 14}V${ry - 12}H${x - 8}Z"/>`, "rail");
for (const x of [606, 742, 960, 1096, 1232, 1368, 1640, 1776]) s.put(`<path class="bf" d="M${x - 9} ${ry - 12}H${x + 9}L${x + 7} 416H${x - 7}Z"/><path class="d2" stroke-width="1.1" d="M${x - 4} ${ry - 8}L${x - 3} 412M${x + 4} ${ry - 8}L${x + 3} 412"/><path class="bf" stroke-width="2.2" d="M${x} 410C${x + 14} 410 ${x + 30} 442 ${x + 24} 454C${x + 18} 464 ${x - 18} 464 ${x - 24} 454C${x - 30} 442 ${x - 14} 410 ${x} 410ZM${x} 422C${x + 8} 422 ${x + 17} 440 ${x + 14} 446C${x + 10} 451 ${x - 10} 451 ${x - 14} 446C${x - 17} 440 ${x - 8} 422 ${x} 422Z" fill-rule="evenodd"/>`, "rail");
s.save();
