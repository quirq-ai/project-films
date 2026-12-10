// addresses: HOW A REQUEST IS SORTED. galileo's one port, read from the code and its own
// diagrams (docs/ARCHITECTURE.md "The picture" and "How a request is sorted";
// src/sources.mjs routeForHost; src/server.mjs handle and proxy; src/files.mjs serveFiles).
// Left, a browser tab on galileo's page: telescope's bar and the frame under it, drawn as a
// diagram. Middle, galileo on 127.0.0.1:4100, where routeForHost reads each request's Host.
// Right, the four answers: galileo's own host (telescope and the sources API), a port source
// (proxied), a files source (read only), and any other host (421).
// Three keyed groups are revealed by the scene on their own words: the sources' addresses
// (K-a), the proxy (K-p) and the read (K-r).
//
// Everything sits inside plate y 170 to 885, so the scene mounts it at 0.94 (src/scenes/
// _mount.mjs PL) clear of the fig line, the HUD and the caption band.
//
//   node assets/plates/src/addresses.mjs

import { W, P, line, circle, rect, path_, centreLine, dimLine, hatch, ticks, folder, file, writing, arrow, arrowHead, register, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const R = [300, 460, 620, 780]; // the four answers' rows
const T = { x: 40, y: 250, w: 340, h: 460 }; // the browser tab
const G = { x: 600, y: 170, w: 220, h: 680 }; // galileo
const DIA = { x: 710, y: 540, r: 40 }; // the Host decision
const BUS = 790; // galileo's exit bus
const DX = 1060; // the answers' glyphs
const TX = DX + 140; // the answers' labels
const BAR_Y = T.y + 70; // telescope's bar, mid line
const FRAME_Y = 520; // the frame's request

// ---------------------------------------------------------------- construction
for (const y of R) con.push(centreLine(G.x + G.w, y, y === R[3] ? DX : 1560, y, [18, 6, 3, 6]));
con.push(centreLine(DIA.x, G.y + 96, DIA.x, G.y + G.h - 50));
con.push(circle(DIA.x, DIA.y, 70));
con.push(dimLine(DX, 205, 1560, 205));
con.push(ticks(DX, 222, 1560, 222, 30, 6, 5));
con.push(line(G.x + G.w + 18, 240, G.x + G.w + 18, 840));
con.push(ticks(T.x, T.y + T.h + 92, T.x + T.w, T.y + T.h + 92, 17, 5, 4));
for (const [x, y] of [[40, 870], [W - 40, 870]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the browser tab (left)
main.push(rect(T.x, T.y, T.w, T.h, 14));
main.push(line(T.x, T.y + 34, T.x + T.w, T.y + 34));
for (const dx of [20, 37, 54]) det.push(circle(T.x + dx, T.y + 17, 5));
// telescope's bar: the mark, the source pill with its dot, the path, reload and open
main.push(rect(T.x + 14, T.y + 50, T.w - 28, 40, 8));
det.push(path_(`M${P(T.x + 27, T.y + 62)}L${P(T.x + 34, T.y + 70)}L${P(T.x + 27, T.y + 78)}M${P(T.x + 44, T.y + 62)}L${P(T.x + 37, T.y + 70)}L${P(T.x + 44, T.y + 78)}`));
det.push(rect(T.x + 56, T.y + 58, 66, 24, 6));
det.push(circle(T.x + 68, T.y + 70, 4));
det.push(rect(T.x + 130, T.y + 58, 140, 24, 6));
det.push(circle(T.x + 288, T.y + 70, 7));
det.push(circle(T.x + 310, T.y + 70, 7));
// the frame, with a page in it
main.push(rect(T.x + 14, T.y + 102, T.w - 28, T.h - 118, 6));
det.push(line(T.x + 32, T.y + 130, T.x + 140, T.y + 130));
det.push(writing(T.x + 32, T.y + 166, 200, 2, 22, 3));
det.push(writing(T.x + 32, T.y + 234, 280, 5, 20, 7));
for (let i = 0; i < 3; i++) det.push(rect(T.x + 32 + i * 96, T.y + 348, 84, 66, 6));
det.push(hatch(T.x + 128, T.y + 348, 84, 66, 9, -40));
lbl.push(mono(T.x, T.y - 44, "A BROWSER TAB", { size: 19, ls: 4 }));
lbl.push(mono(T.x, T.y - 16, "localhost:4100/s/acme/pricing", { size: 17, ls: 0 }));
lbl.push(note(T.x + 6, T.y + T.h + 40, "telescope's bar, and one", { size: 23 }));
lbl.push(note(T.x + 6, T.y + T.h + 68, "source in its frame", { size: 23 }));

// requests leave the tab: the bar's own calls, and the frame's pages
main.push(arrow(T.x + T.w, BAR_Y, G.x, BAR_Y, 12));
lbl.push(mono(T.x + T.w + 14, BAR_Y - 13, "localhost:4100", { size: 17, ls: 0 }));
main.push(arrow(T.x + T.w, FRAME_Y, G.x, FRAME_Y, 12));

// ---------------------------------------------------------------- galileo (middle)
main.push(rect(G.x, G.y, G.w, G.h, 16));
main.push(line(G.x, G.y + 84, G.x + G.w, G.y + 84));
lbl.push(mono(G.x + G.w / 2, G.y + 40, "GALILEO", { anchor: "middle", size: 24, ls: 7, weight: 600 }));
lbl.push(mono(G.x + G.w / 2, G.y + 68, "127.0.0.1:4100", { anchor: "middle", size: 17, ls: 1 }));
// the two inbound lines gather into the Host decision
main.push(path_(`M${P(G.x, BAR_Y)}L${P(G.x + 36, BAR_Y)}L${P(G.x + 36, DIA.y)}`));
main.push(path_(`M${P(G.x, FRAME_Y)}L${P(G.x + 36, FRAME_Y)}`));
main.push(path_(`M${P(G.x + 36, DIA.y)}L${P(DIA.x - DIA.r - 2, DIA.y)}` + arrowHead(DIA.x - DIA.r - 2, DIA.y, 0, 9)));
main.push(path_(`M${P(DIA.x, DIA.y - DIA.r)}L${P(DIA.x + DIA.r, DIA.y)}L${P(DIA.x, DIA.y + DIA.r)}L${P(DIA.x - DIA.r, DIA.y)}Z`));
lbl.push(mono(DIA.x, DIA.y + 6, "Host", { anchor: "middle", size: 17, ls: 0 }));
lbl.push(mono(DIA.x, DIA.y + 92, "routeForHost", { anchor: "middle", size: 17, ls: 0 }));
lbl.push(note(DIA.x, DIA.y + 124, "which source", { anchor: "middle", size: 22 }));
lbl.push(note(DIA.x, DIA.y + 150, "a Host means", { anchor: "middle", size: 22 }));
// the exit bus to the four answers
main.push(path_(`M${P(DIA.x + DIA.r, DIA.y)}L${P(BUS, DIA.y)}`));
main.push(path_(`M${P(BUS, R[0])}L${P(BUS, R[3])}`));
for (const y of R) det.push(circle(BUS, y, 5));
det.push(ticks(G.x + 22, G.y + G.h - 56, G.x + G.w - 22, G.y + G.h - 56, 16, 5, 4));
lbl.push(mono(G.x + G.w / 2, G.y + G.h - 20, "ONE PORT", { anchor: "middle", size: 17, ls: 4 }));

// ---------------------------------------------------------------- 1. galileo's own host
{
  const y = R[0];
  main.push(arrow(BUS, y, DX, y, 12));
  lbl.push(mono(G.x + G.w + 14, y - 13, "localhost:4100", { size: 17, ls: 0 }));
  main.push(rect(DX + 8, y - 44, 112, 88, 8));
  det.push(line(DX + 8, y - 26, DX + 120, y - 26));
  det.push(writing(DX + 22, y - 4, 84, 3, 16, 11));
  lbl.push(mono(TX, y - 6, "TELESCOPE", { size: 20, ls: 3 }));
  lbl.push(mono(TX, y + 22, "and the sources API", { size: 17, ls: 0 }));
  main.push(file(DX + 400, y - 42, 58, 76));
  det.push(writing(DX + 412, y - 10, 32, 3, 12, 5));
  lbl.push(mono(DX + 429, y + 62, "data/sources.json", { anchor: "middle", size: 16, ls: 0 }));
}

// ---------------------------------------------------------------- 2. a port source (proxied)
{
  const y = R[1];
  main.push(rect(DX + 8, y - 44, 112, 88, 8));
  det.push(line(DX + 8, y - 14, DX + 120, y - 14));
  det.push(line(DX + 8, y + 16, DX + 120, y + 16));
  for (const yy of [y - 29, y + 1, y + 31]) det.push(circle(DX + 102, yy, 4));
  det.push(rect(DX + 22, y - 36, 38, 14, 3));
  lbl.push(mono(TX, y - 6, "AN APP ON A PORT", { size: 20, ls: 3 }));
  lbl.push(mono(TX, y + 22, "localhost:5173", { size: 17, ls: 0 }));
  lbl.push(note(TX, y + 54, "WebSockets too, so hot reload works", { size: 22 }));
}

// ---------------------------------------------------------------- 3. a files source (read only)
{
  const y = R[2];
  main.push(folder(DX + 10, y - 40, 112, 80));
  det.push(file(DX + 30, y - 20, 32, 44));
  det.push(file(DX + 70, y - 24, 32, 44));
  lbl.push(mono(TX, y - 6, "A FOLDER, OR A FILE", { size: 20, ls: 3 }));
  lbl.push(mono(TX, y + 22, "~/notes", { size: 17, ls: 0 }));
  lbl.push(note(TX, y + 54, "GET and HEAD only, nothing hidden", { size: 22 }));
}

// ---------------------------------------------------------------- 4. any other host
{
  const y = R[3];
  main.push(path_(`M${P(BUS, y)}L${P(DX + 26, y)}`));
  lbl.push(mono(G.x + G.w + 14, y - 13, "any other host", { size: 17, ls: 0 }));
  main.push(circle(DX + 64, y, 36));
  main.push(line(DX + 39, y + 25, DX + 89, y - 25));
  lbl.push(display(TX, y + 20, "421", { size: 58 }));
  lbl.push(mono(TX + 104, y + 4, "AND NOTHING ELSE", { size: 18, ls: 3 }));
}

writePlate("addresses", "How a request is sorted: galileo reads each request's Host", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the sources' addresses, the proxy, the read
appendKeyed("addresses", {
  a: {
    w: 2.2,
    items: [
      mono(T.x + T.w + 14, FRAME_Y - 13, "acme.localhost:4100", { size: 17, ls: 0 }),
      mono(G.x + G.w + 14, R[1] - 13, "acme.localhost:4100", { size: 17, ls: 0 }),
      mono(G.x + G.w + 14, R[2] - 13, "notes.localhost:4100", { size: 17, ls: 0 }),
    ],
  },
  p: {
    w: 3.4,
    items: [path_(`M${P(BUS, R[1])}L${P(DX - 2, R[1])}` + arrowHead(DX - 2, R[1], 0, 13)), mono(G.x + G.w + 14, R[1] + 30, "PROXIED", { size: 17, ls: 3 })],
  },
  r: {
    w: 3.4,
    items: [path_(`M${P(BUS, R[2])}L${P(DX - 2, R[2])}` + arrowHead(DX - 2, R[2], 0, 13)), mono(G.x + G.w + 14, R[2] + 30, "READ ONLY", { size: 17, ls: 3 })],
  },
});
