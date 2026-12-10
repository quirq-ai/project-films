// box: THE BOX. The film's opening image, and its ghost at the close. One container in side
// elevation (a cutaway shows the command it starts, README.md:23), its /data volume beside it
// (Dockerfile:21,25), and the Remote Control path out to claude.ai/code in a browser and the
// Claude app on a phone (README.md:3-5; the docs name iOS and Android, FACTS.md). The
// browser and phone are plain line drawings, nobody's interface, and carry no logo.
// Keyed groups (scene 01 draws each on its word): rc (the path's stem and its label), b and
// bp (the browser, its path), p and pp (the phone, its path).
//
//   node assets/plates/src/box.mjs

import { W, H, line, circle, rect, path_, centreLine, dimLine, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(60, 520, 1540, 520));
con.push(centreLine(440, 330, 440, 780));
con.push(centreLine(1275, 110, 1275, 820));
con.push(dimLine(120, 770, 700, 770));
con.push(ticks(120, 800, 700, 800, 29, 6, 4));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the container (side elevation)
const C = { x: 120, y: 410, w: 640, h: 280 };
const CUT = { x: 230, y: 470, w: 420, h: 160 };
main.push(rect(C.x, C.y, C.w, C.h, 4));
main.push(line(C.x, C.y + 26, C.x + C.w, C.y + 26));
main.push(line(C.x, C.y + C.h - 26, C.x + C.w, C.y + C.h - 26));
for (const [x, y] of [[C.x, C.y], [C.x + C.w - 34, C.y], [C.x, C.y + C.h - 26], [C.x + C.w - 34, C.y + C.h - 26]]) main.push(rect(x, y, 34, 26, 2));
// corrugation ribs, broken round the cutaway
for (let x = C.x + 48; x <= C.x + C.w - 48; x += 22) {
  const top = C.y + 34, bot = C.y + C.h - 34;
  if (x > CUT.x - 12 && x < CUT.x + CUT.w + 12) {
    det.push(line(x, top, x, CUT.y - 10));
    det.push(line(x, CUT.y + CUT.h + 10, x, bot));
  } else det.push(line(x, top, x, bot));
}
// the cutaway and what it shows: a terminal running the command
main.push(rect(CUT.x, CUT.y, CUT.w, CUT.h, 3));
det.push(rect(CUT.x + 22, CUT.y + 20, CUT.w - 44, CUT.h - 40, 7));
det.push(line(CUT.x + 22, CUT.y + 46, CUT.x + CUT.w - 22, CUT.y + 46));
for (const dx of [40, 56, 72]) det.push(circle(CUT.x + dx, CUT.y + 33, 4));
det.push(line(CUT.x + 44, CUT.y + 116, CUT.x + 62, CUT.y + 116));
// ground under the container and the volume
main.push(line(80, 690, 940, 690));
let g = "";
for (let x = 92; x <= 930; x += 18) g += `M${P(x, 692)}L${P(x - 12, 708)}`;
det.push(path_(g));

// ---------------------------------------------------------------- the volume, /data
const V = { cx: 852, top: 590, bot: 676, rx: 52, ry: 14 };
main.push(path_(`M${P(V.cx - V.rx, V.top)}L${P(V.cx - V.rx, V.bot)}A${V.rx} ${V.ry} 0 0 0 ${P(V.cx + V.rx, V.bot)}L${P(V.cx + V.rx, V.top)}`));
main.push(`<ellipse cx="${V.cx}" cy="${V.top}" rx="${V.rx}" ry="${V.ry}"/>`);
det.push(path_(`M${P(V.cx - V.rx, V.top + 30)}A${V.rx} ${V.ry} 0 0 0 ${P(V.cx + V.rx, V.top + 30)}`));
det.push(path_(`M${P(V.cx - V.rx, V.top + 58)}A${V.rx} ${V.ry} 0 0 0 ${P(V.cx + V.rx, V.top + 58)}`));
main.push(path_(`M${P(C.x + C.w, 640)}L${P(V.cx - V.rx, 640)}`));
det.push(rect(C.x + C.w - 2, 632, 10, 16, 2));

// ---------------------------------------------------------------- labels (base)
lbl.push(mono(440, 388, "THE CONTAINER", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(mono(CUT.x + 72, CUT.y + 92, "$ claude remote-control", { size: 22, ls: 0 }));
lbl.push(mono(V.cx, 742, "/data", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(note(V.cx, 780, "the sign-in and the work", { anchor: "middle", size: 24 }));

writePlate("box", "The box: one container running claude remote-control, its /data volume, and the Remote Control path to a browser and a phone", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the path out
const J = { x: 985, y: 520 };
const B = { x: 1045, y: 150, w: 460, h: 280 };
const F = { x: 1205, y: 500, w: 140, h: 270 };

const browser = [];
browser.push(rect(B.x, B.y, B.w, B.h, 12));
browser.push(line(B.x, B.y + 44, B.x + B.w, B.y + 44));
for (const dx of [22, 40, 58]) browser.push(circle(B.x + dx, B.y + 22, 5));
browser.push(rect(B.x + 84, B.y + 11, B.w - 108, 22, 11));
for (let i = 0; i < 3; i++) {
  const y = B.y + 72 + i * 58;
  browser.push(rect(B.x + 30, y, B.w - 60, 40, 7));
  browser.push(writing(B.x + 50, y + 15, 210 - i * 30, 2, 12, 3 + i));
}
browser.push(mono(B.x + B.w / 2, B.y + B.h + 40, "claude.ai/code", { anchor: "middle", size: 23, ls: 1 }));

const phone = [];
phone.push(rect(F.x, F.y, F.w, F.h, 22));
phone.push(rect(F.x + 10, F.y + 30, F.w - 20, F.h - 62, 6));
phone.push(line(F.x + 52, F.y + 16, F.x + 88, F.y + 16));
phone.push(circle(F.x + F.w / 2, F.y + F.h - 16, 7));
for (let i = 0; i < 3; i++) {
  const y = F.y + 48 + i * 50;
  phone.push(rect(F.x + 20, y, F.w - 40, 36, 6));
  phone.push(writing(F.x + 30, y + 13, 70 - i * 10, 2, 11, 9 + i));
}
phone.push(note(F.x + F.w / 2, F.y + F.h + 42, "the Claude app", { anchor: "middle", size: 26 }));

appendKeyed("box", {
  rc: {
    w: 3.4,
    items: [
      path_(`M${P(C.x + C.w + 6, J.y)}L${P(J.x - 7, J.y)}`),
      circle(J.x, J.y, 7),
      mono(874, 500, "REMOTE CONTROL", { anchor: "middle", size: 17, ls: 3 }),
    ],
  },
  b: { w: 2.2, items: browser },
  bp: { w: 3.4, items: [path_(`M${P(J.x + 5, J.y - 5)}Q${P(J.x + 30, B.y + 150)} ${P(B.x - 10, B.y + 150)}` + arrowHead(B.x - 10, B.y + 150, 0.04, 13))] },
  p: { w: 2.2, items: phone },
  pp: { w: 3.4, items: [path_(`M${P(J.x + 5, J.y + 5)}Q${P(J.x + 40, F.y + 140)} ${P(F.x - 10, F.y + 140)}` + arrowHead(F.x - 10, F.y + 140, -0.04, 13))] },
});
