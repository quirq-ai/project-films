// path: THE REMOTE CONTROL PATH (scene 07). The container runs
// `claude remote-control --name film-demo` (the LOCAL RUN's log line, server.mjs:94-96); the
// path leads to claude.ai/code in a browser and the Claude app on a phone, where the session is
// picked by its name ("--name sets a custom session title visible in the session list at
// claude.ai/code", the Remote Control docs; README.md:23-24). The session lists are drawn as
// plain rows: a diagram, not anyone's interface. The top left stays empty for the connect
// page's capture, which scene 07 mounts there.
// Keyed groups: rc (the stem), nm (the name in the cutaway), b, bp, nb (browser, its path, the
// name in its list), p, pp, np (the same for the phone), dv (the drive pulse, device to box).
//
//   node assets/plates/src/path.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(40, 610, 1560, 610));
con.push(centreLine(310, 440, 310, 800));
con.push(ticks(70, 790, 550, 790, 24, 6, 4));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the container
const C = { x: 70, y: 500, w: 480, h: 220 };
const CUT = { x: 120, y: 540, w: 380, h: 140 };
main.push(rect(C.x, C.y, C.w, C.h, 4));
main.push(line(C.x, C.y + 22, C.x + C.w, C.y + 22));
main.push(line(C.x, C.y + C.h - 22, C.x + C.w, C.y + C.h - 22));
for (const [x, y] of [[C.x, C.y], [C.x + C.w - 30, C.y], [C.x, C.y + C.h - 22], [C.x + C.w - 30, C.y + C.h - 22]]) main.push(rect(x, y, 30, 22, 2));
for (let x = C.x + 40; x <= C.x + C.w - 40; x += 20) {
  if (x > CUT.x - 10 && x < CUT.x + CUT.w + 10) {
    det.push(line(x, C.y + 30, x, CUT.y - 8));
    det.push(line(x, CUT.y + CUT.h + 8, x, C.y + C.h - 30));
  } else det.push(line(x, C.y + 30, x, C.y + C.h - 30));
}
main.push(rect(CUT.x, CUT.y, CUT.w, CUT.h, 3));
det.push(rect(CUT.x + 16, CUT.y + 14, CUT.w - 32, CUT.h - 28, 6));
det.push(line(CUT.x + 16, CUT.y + 38, CUT.x + CUT.w - 16, CUT.y + 38));
for (const dx of [32, 46, 60]) det.push(circle(CUT.x + dx, CUT.y + 26, 3.5));
main.push(line(40, 720, 640, 720));
let g = "";
for (let x = 52; x <= 630; x += 18) g += `M${P(x, 722)}L${P(x - 12, 738)}`;
det.push(path_(g));

lbl.push(mono(C.x + C.w / 2, 478, "THE CONTAINER", { anchor: "middle", size: 20, ls: 5 }));
// the command, as the LOCAL RUN logged it; the name is keyed (accent)
const TX = CUT.x + 36;
lbl.push(mono(TX, CUT.y + 76, "$ claude remote-control", { size: 21, ls: 0 }));
lbl.push(mono(TX + 4 * 12.6, CUT.y + 106, "--name", { size: 21, ls: 0 }));

writePlate("path", "The Remote Control path: the container runs claude remote-control --name film-demo, and the session is picked by name in claude.ai/code or the Claude app", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const J = { x: 760, y: 610 };
const B = { x: 965, y: 140, w: 555, h: 320 };
const F = { x: 1245, y: 545, w: 150, h: 260 };

const browser = [];
browser.push(rect(B.x, B.y, B.w, B.h, 12));
browser.push(line(B.x, B.y + 44, B.x + B.w, B.y + 44));
for (const dx of [22, 40, 58]) browser.push(circle(B.x + dx, B.y + 22, 5));
browser.push(rect(B.x + 84, B.y + 11, B.w - 108, 22, 11));
const BR = (i) => B.y + 74 + i * 78;
for (const i of [0, 1, 2]) browser.push(rect(B.x + 30, BR(i), B.w - 60, 54, 8));
browser.push(writing(B.x + 54, BR(0) + 21, 240, 2, 12, 3));
browser.push(writing(B.x + 54, BR(2) + 21, 200, 2, 12, 5));
browser.push(mono(B.x + B.w / 2, B.y + B.h + 44, "claude.ai/code", { anchor: "middle", size: 24, ls: 1 }));

const phone = [];
phone.push(rect(F.x, F.y, F.w, F.h, 22));
phone.push(rect(F.x + 10, F.y + 30, F.w - 20, F.h - 60, 6));
phone.push(line(F.x + 55, F.y + 16, F.x + 95, F.y + 16));
phone.push(circle(F.x + F.w / 2, F.y + F.h - 15, 7));
const FR = (i) => F.y + 46 + i * 54;
for (const i of [0, 1, 2]) phone.push(rect(F.x + 18, FR(i), F.w - 36, 40, 6));
phone.push(writing(F.x + 30, FR(0) + 15, 70, 2, 11, 9));
phone.push(writing(F.x + 30, FR(2) + 15, 60, 2, 11, 11));
phone.push(note(F.x + F.w + 26, F.y + 150, "the Claude app", { size: 28 }));

const bp = `M${P(J.x + 5, J.y - 5)}Q${P(J.x + 40, B.y + 195)} ${P(B.x - 10, B.y + 195)}`;
const pp = `M${P(J.x + 5, J.y + 5)}Q${P(J.x + 60, F.y + 120)} ${P(F.x - 10, F.y + 120)}`;
// the drive pulses run the other way: from each device back through the stem to the box
const bpBack = `M${P(B.x - 10, B.y + 195)}Q${P(J.x + 40, B.y + 195)} ${P(J.x + 5, J.y - 5)}L${P(C.x + C.w + 6, J.y - 5)}`;
const ppBack = `M${P(F.x - 10, F.y + 120)}Q${P(J.x + 60, F.y + 120)} ${P(J.x + 5, J.y + 5)}L${P(C.x + C.w + 6, J.y + 5)}`;

appendKeyed("path", {
  rc: {
    w: 3.4,
    items: [path_(`M${P(C.x + C.w + 6, J.y)}L${P(J.x - 7, J.y)}`), circle(J.x, J.y, 7), mono((C.x + C.w + J.x) / 2, J.y - 18, "REMOTE CONTROL", { anchor: "middle", size: 16, ls: 3 })],
  },
  nm: { w: 2, items: [mono(TX + 11 * 12.6, CUT.y + 106, "film-demo", { size: 21, ls: 0, weight: 600 })] },
  b: { w: 2.2, items: browser },
  bp: { w: 3.4, items: [path_(bp + arrowHead(B.x - 10, B.y + 195, 0.02, 13))] },
  nb: { w: 2.6, items: [rect(B.x + 22, BR(1) - 8, B.w - 44, 70, 12), mono(B.x + 54, BR(1) + 36, "film-demo", { size: 26, ls: 0, weight: 600 })] },
  p: { w: 2.2, items: phone },
  pp: { w: 3.4, items: [path_(pp + arrowHead(F.x - 10, F.y + 120, -0.02, 13))] },
  np: { w: 2.4, items: [rect(F.x + 12, FR(1) - 6, F.w - 24, 52, 9), mono(F.x + 30, FR(1) + 26, "film-demo", { size: 17, ls: 0, weight: 600 })] },
  dv: { w: 4.2, items: [path_(bpBack), path_(ppBack)] },
});
