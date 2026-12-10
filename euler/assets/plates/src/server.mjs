// server: ONE SERVER, ONE PORT. Where each app runs (FACTS.md, Where each app runs). A
// browser asks localhost:2713; one Node process (node bin/euler.mjs) listens on 127.0.0.1:2713
// and sends each path to its handler inside the same process: / to Euler Home, /app/innernet/
// and /app/instants/ to their prepared Next.js handlers, /app/quitter/ to its built files
// (src/server.mjs:29-33,76, src/compiled.mjs:60-112,174-190). The base layers draw the
// process, the browser and the handlers; the scene reveals keyed groups on its words:
//   K-port    the ring on the socket and the port number ("2713")
//   K-serve   the fan of routes from the server to every path ("serves")
//   K-path    the paths underlined ("path")
//   K-proxy, K-xproxy    a proxy to an app's own port, then its cross ("No proxy")
//   K-iframe, K-xiframe  an app inside an iframe, then its cross ("no iframe")
// Nothing below y 850: the film's captions sit under the plate.
//
//   node assets/plates/src/server.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrow, arrowHead, writing } from "./lib.mjs";
import { browser } from "./glyphs.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 410; // the request's line: browser, socket, server
const BOX = { x: 520, y: 180, w: 1000, h: 460 };
const SRV = { x: 566, y: 362, w: 196, h: 96 };
const ROWS = [
  { y: 290, path: "/", to: "Euler Home", sub: "app/home" },
  { y: 370, path: "/app/innernet/", to: "Next.js handler", sub: ".next-euler/" },
  { y: 450, path: "/app/quitter/", to: "static files", sub: "dist-euler/" },
  { y: 530, path: "/app/instants/", to: "Next.js handler", sub: ".next-euler/" },
];
const PX0 = 836; // where the paths start
const HB = { x: 1104, w: 384, h: 54 }; // handler boxes

// ---------------------------------------------------------------- construction
con.push(centreLine(50, CY, 1550, CY));
con.push(centreLine(PX0 - 14, 250, PX0 - 14, 570, [18, 8, 3, 8]));
con.push(ticks(BOX.x, 152, BOX.x + BOX.w, 152, 50, 5, 5, -1));
con.push(line(BOX.x, 152, BOX.x + BOX.w, 152));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the browser
const b = browser(70, CY - 112, 320, 224);
main.push(...b.main);
det.push(...b.det);
det.push(writing(96, CY + 2, 268, 4, 24, 5));
lbl.push(mono(98, CY - 52, "localhost:2713/app/…", { size: 15, ls: 0 }));
lbl.push(mono(230, CY + 150, "YOUR BROWSER", { anchor: "middle", size: 16, ls: 3 }));
main.push(arrow(402, CY, BOX.x - 22, CY, 12));

// ---------------------------------------------------------------- the process and its one socket
main.push(rect(BOX.x, BOX.y, BOX.w, BOX.h, 18));
lbl.push(mono(BOX.x + 32, BOX.y + 42, "ONE NODE PROCESS", { size: 18, ls: 4 }));
lbl.push(mono(BOX.x + 32, BOX.y + 70, "node bin/euler.mjs", { size: 15, ls: 0.5 }));
main.push(circle(BOX.x, CY, 17));
det.push(circle(BOX.x, CY, 7));
det.push(line(BOX.x + 17, CY, SRV.x, CY));
main.push(rect(SRV.x, SRV.y, SRV.w, SRV.h, 10));
lbl.push(mono(SRV.x + SRV.w / 2, SRV.y + 40, "HTTP server", { anchor: "middle", size: 17, ls: 0.5 }));
lbl.push(mono(SRV.x + SRV.w / 2, SRV.y + 68, "127.0.0.1:2713", { anchor: "middle", size: 15, ls: 0 }));

// ---------------------------------------------------------------- routes and handlers
for (const r of ROWS) {
  lbl.push(mono(PX0, r.y + 7, r.path, { size: 20, ls: 0 }));
  det.push(arrow(1040, r.y, HB.x - 12, r.y, 9));
  main.push(rect(HB.x, r.y - HB.h / 2, HB.w, HB.h, 9));
  lbl.push(mono(HB.x + 20, r.y + 6, r.to, { size: 17, ls: 0 }));
  lbl.push(mono(HB.x + HB.w - 18, r.y + 6, r.sub, { anchor: "end", size: 15, ls: 0 }));
}
lbl.push(mono(BOX.x + BOX.w - 24, BOX.y + BOX.h - 24, "src/server.mjs · src/compiled.mjs", { anchor: "end", size: 13, ls: 0.5 }));

// ---------------------------------------------------------------- keyed
const keyed = {
  port: { w: 3, items: [] }, serve: { w: 2.2, items: [] }, path: { w: 3, items: [] },
  proxy: { w: 2.2, items: [] }, xproxy: { w: 3.4, items: [] }, iframe: { w: 2.2, items: [] }, xiframe: { w: 3.4, items: [] },
};
keyed.port.items.push(circle(BOX.x, CY, 31));
keyed.port.items.push(mono(BOX.x - 66, CY - 22, "2713", { anchor: "middle", size: 24, ls: 1, weight: 600 }));
for (const r of ROWS) {
  const x0 = SRV.x + SRV.w, x1 = PX0 - 22;
  keyed.serve.items.push(path_(`M${P(x0, CY)}C${P(x0 + 34, CY)} ${P(x1 - 34, r.y)} ${P(x1, r.y)}` + arrowHead(x1, r.y, 0, 9)));
  const w = r.path.length * 12;
  keyed.path.items.push(line(PX0, r.y + 18, PX0 + w, r.y + 18));
}
// no proxy: Euler forwarding to an app server on its own port
const PR = { x: 640, y: 700, w: 250, h: 70 };
keyed.proxy.items.push(path_(`M${P(765, BOX.y + BOX.h + 8)}L${P(765, PR.y - 12)}` + arrowHead(765, PR.y - 12, Math.PI / 2, 10)));
keyed.proxy.items.push(rect(PR.x, PR.y, PR.w, PR.h, 10));
keyed.proxy.items.push(circle(PR.x + PR.w, PR.y + PR.h / 2, 11));
keyed.proxy.items.push(mono(PR.x + 22, PR.y + 43, "app's own server", { size: 16, ls: 0 }));
keyed.proxy.items.push(note(765, 820, "a proxy to each app's own port", { anchor: "middle", size: 24 }));
keyed.xproxy.items.push(line(PR.x - 20, PR.y - 16, PR.x + PR.w + 34, PR.y + PR.h + 16));
keyed.xproxy.items.push(line(PR.x + PR.w + 34, PR.y - 16, PR.x - 20, PR.y + PR.h + 16));
// no iframe: a page that frames another app
const IF = { x: 1150, y: 680, w: 260, h: 104 };
keyed.iframe.items.push(rect(IF.x, IF.y, IF.w, IF.h, 10));
keyed.iframe.items.push(line(IF.x, IF.y + 22, IF.x + IF.w, IF.y + 22));
keyed.iframe.items.push(rect(IF.x + 30, IF.y + 36, IF.w - 60, IF.h - 50, 6));
keyed.iframe.items.push(mono(IF.x + IF.w / 2, IF.y + 74, "<iframe>", { anchor: "middle", size: 17, ls: 0 }));
keyed.iframe.items.push(note(IF.x + IF.w / 2, 820, "an app framed inside a page", { anchor: "middle", size: 24 }));
keyed.xiframe.items.push(line(IF.x - 20, IF.y - 12, IF.x + IF.w + 20, IF.y + IF.h + 12));
keyed.xiframe.items.push(line(IF.x + IF.w + 20, IF.y - 12, IF.x - 20, IF.y + IF.h + 12));

writePlate("server", "One server, one port: every app under its own path in one Node process", { con, main, det, acc, lbl });
appendKeyed("server", keyed);
