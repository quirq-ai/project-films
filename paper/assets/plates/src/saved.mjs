// saved: WHERE A STROKE GOES. Lifting the pen ends the gesture (app.js:288, :251-260), which
// commits the elements (app.js:157-164) and persists (app.js:71-84): saveNotebook() snapshots
// the whole notebook into one record (storage.js:251-257, :278-284) and puts it in IndexedDB,
// database paper-notes, store notebooks, key main (storage.js:3-5, :169-175). Outside the
// browser, the app's host only ever serves the page's four files (GET); app.js and storage.js
// contain no fetch, XMLHttpRequest, WebSocket or sendBeacon, and the session's network log
// shows 12 requests, all GET, none with a body (FACTS.md).
//
// Keyed groups: K-wall (the browser's edge in the accent, on "browser") and K-none (the empty
// way out and the zero list, on "Nothing").
//
//   node assets/plates/src/saved.mjs

import { W, H, line, circle, ellipse, rect, path_, polyline, arrow, curveArrow, register, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the browser window
const WIN = { x: 80, y: 120, w: 1070, h: 760 };
main.push(rect(WIN.x, WIN.y, WIN.w, WIN.h, 18));
det.push(line(WIN.x, WIN.y + 52, WIN.x + WIN.w, WIN.y + 52));
for (const dx of [32, 56, 80]) det.push(circle(WIN.x + dx, WIN.y + 26, 6));
det.push(rect(WIN.x + 116, WIN.y + 12, 560, 28, 14));
lbl.push(mono(WIN.x + 136, WIN.y + 32, "paper-xo-xxmewqe.dev.apps.hello-xo.nl", { size: 16, ls: 0 }));
lbl.push(mono(WIN.x + WIN.w, WIN.y - 18, "THIS BROWSER, ON THIS DEVICE", { anchor: "end", size: 18, ls: 4 }));

// ---------------------------------------------------------------- lift the pen
// an ink line ending under a pen held just above it
const ink = [[150, 336], [190, 324], [232, 318], [276, 320], [318, 314]];
main.push(polyline(ink));
{
  const tip = [346, 288], a = -Math.PI / 4, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]];
  const at = (s, t) => [tip[0] + u[0] * s + n[0] * t, tip[1] + u[1] * s + n[1] * t];
  main.push(path_(`M${P(...tip)}L${P(...at(34, 11))}L${P(...at(150, 11))}L${P(...at(150, -11))}L${P(...at(34, -11))}Z`));
  det.push(path_(`M${P(...at(34, 11))}L${P(...at(34, -11))}M${P(...at(126, 11))}L${P(...at(126, -11))}`));
  det.push(arrow(...at(40, 34), ...at(86, 34), 9));
}
lbl.push(mono(150, 380, "LIFT THE PEN: pointerup", { size: 18, ls: 2 }));

// ---------------------------------------------------------------- the calls, in order
const calls = [["commitElements()", "app.js:157"], ["persist()", "app.js:71"], ["saveNotebook()", "storage.js:278"]];
calls.forEach(([fn, ref], i) => {
  const y = 436 + i * 108;
  det.push(rect(140, y, 400, 62, 10));
  lbl.push(mono(162, y + 39, fn, { size: 22, ls: 0 }));
  lbl.push(mono(522, y + 38, ref, { anchor: "end", size: 15, ls: 1 }));
  det.push(arrow(240, i === 0 ? 394 : y - 44, 240, y - 6, 9));
});

// ---------------------------------------------------------------- IndexedDB (the accent)
const C = { x: 850, top: 290, bot: 540, rx: 172, ry: 38 };
acc.push(ellipse(C.x, C.top, C.rx, C.ry));
acc.push(path_(`M${P(C.x - C.rx, C.top)}L${P(C.x - C.rx, C.bot)}A${C.rx} ${C.ry} 0 0 0 ${P(C.x + C.rx, C.bot)}L${P(C.x + C.rx, C.top)}`));
for (const y of [373, 456]) det.push(path_(`M${P(C.x - C.rx, y)}A${C.rx} ${C.ry} 0 0 0 ${P(C.x + C.rx, y)}`));
acc.push(curveArrow(540, 683, 640, 650, C.x - C.rx - 8, 470, 14));
lbl.push(mono(566, 722, "put(record, \"main\")", { size: 17, ls: 0 }));
lbl.push(display(C.x, 618, "IndexedDB", { anchor: "middle", size: 54 }));
lbl.push(mono(C.x, 654, "paper-notes  ›  notebooks  ›  main", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(mono(640, 760, "{ format: \"paper-notes-record-v1\",", { size: 19, ls: 0 }));
lbl.push(mono(640 + 22.8, 790, "savedAt: 1796883409973,", { size: 19, ls: 0 }));
lbl.push(mono(640 + 22.8, 820, "notebook: { version: 1, notes: [ … ] } }", { size: 19, ls: 0 }));
lbl.push(note(640, 856, "the whole notebook, on every save", { size: 24 }));

// ---------------------------------------------------------------- outside: the app's host
for (let i = 0; i < 3; i++) {
  main.push(rect(1300, 300 + i * 52, 200, 40, 8));
  det.push(circle(1322, 320 + i * 52, 5));
  det.push(line(1350, 320 + i * 52, 1470, 320 + i * 52));
}
lbl.push(mono(1400, 278, "THE APP'S HOST", { anchor: "middle", size: 18, ls: 3 }));
det.push(arrow(1290, 376, WIN.x + WIN.w + 10, 376, 12));
lbl.push(mono(1222, 360, "GET", { anchor: "middle", size: 16, ls: 2 }));
["index.html", "styles.css", "app.js", "storage.js"].forEach((f, i) => lbl.push(mono(1300, 496 + i * 28, f, { size: 17, ls: 0 })));
lbl.push(note(1300, 474, "the page itself", { size: 22 }));

// ---------------------------------------------------------------- keyed: the edge, and the way out
const wall = [rect(WIN.x, WIN.y, WIN.w, WIN.h, 18)];
const none = [
  path_(`M${P(WIN.x + WIN.w + 6, 706)}L${P(1236, 706)}M${P(1244, 684)}L${P(1244, 728)}`),
  mono(1270, 662, "SENT OUT", { size: 18, ls: 4 }),
  ...[["fetch", 0], ["XMLHttpRequest", 0], ["WebSocket", 0], ["sendBeacon", 0]].flatMap(([s, v], i) => [
    mono(1270, 698 + i * 30, s, { size: 18, ls: 0 }),
    mono(1548, 698 + i * 30, String(v), { anchor: "end", size: 18, ls: 0 }),
  ]),
  note(1270, 832, "in app.js and storage.js", { size: 21 }),
  note(1270, 862, "12 requests, all GET, no body", { size: 21 }),
];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("saved", "Saved: lifting the pen writes the whole notebook to IndexedDB in this browser; nothing is sent out", { con, main, det, acc, lbl });
appendKeyed("saved", {
  wall: { w: 3.4, items: wall },
  none: { w: 2.6, items: none },
});
