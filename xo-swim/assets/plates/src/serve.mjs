// serve: NO BUILD STEP. The app is plain files (index.html, 3 CSS files, 25 ES modules in
// js/; README.md:15 "no build step, no npm, no CDN"), served by serve.py, 286 lines of Python
// standard library (serve.py:1-24). serve.py hands the browser the pages, forwards /api/* to
// XO Space's API at XO_API (default 127.0.0.1:5002; serve.py:37-40), relays live events
// unbuffered, and refuses what the UI never needs: requests from a page it did not serve,
// and routes that expose secrets, raw files or file writes (NEVER_FORWARD, serve.py:75-88).
//
//   node assets/plates/src/serve.mjs

import { W, H, circle, rect, path_, P, centreLine, dimLine, ticks, hatch, folder, file, writing, register, arrow, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const files = [], filesT = [], nob = [], srv = [], srvT = [], guard = [], guardT = [], api = [], apiT = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(70, 470, W - 70, 470));
con.push(centreLine(800, 110, 800, 860));
con.push(dimLine(560, 800, 1040, 800));
con.push(ticks(560, 820, 1040, 820, 24, 6, 4));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the app's files (left)
const FX = 110, FY = 190;
main.push(folder(FX, FY, 300, 380, 0.5));
lbl.push(mono(FX + 20, FY + 44, "xo-swim/", { size: 22, ls: 2, weight: 600 }));
const rows = [
  ["index.html", 1],
  ["css/", 3],
  ["js/", 25],
  ["serve.py", 1],
];
rows.forEach(([name, n], i) => {
  const y = FY + 100 + i * 66;
  if (name.endsWith("/")) files.push(folder(FX + 28, y - 26, 40, 32));
  else files.push(file(FX + 32, y - 30, 30, 38));
  filesT.push(mono(FX + 88, y, name, { size: 22, ls: 1 }));
  if (n > 1) filesT.push(mono(FX + 276, y, `${n} FILES`, { anchor: "end", size: 16, ls: 2 }));
});
nob.push(path_(`M${P(FX, FY + 412)}L${P(FX + 300, FY + 412)}`));
filesT.push(note(FX, FY + 456, "no build step, no npm, no CDN", { size: 28 }));

// ---------------------------------------------------------------- the browser (top)
const BX = 640, BY = 120, BW = 320, BH = 150;
srv.push(rect(BX, BY, BW, BH, 12));
srv.push(path_(`M${P(BX, BY + 34)}L${P(BX + BW, BY + 34)}`));
srv.push(writing(BX + 30, BY + 72, BW - 60, 3, 22, 5));
srvT.push(mono(BX + BW + 24, BY + 30, "YOUR BROWSER", { size: 20, ls: 4 }));
// pages down, /api/* up
srv.push(arrow(760, 410, 760, BY + BH + 16, 12));
srv.push(arrow(840, BY + BH + 16, 840, 410, 12));
srvT.push(mono(744, 350, "PAGES", { anchor: "end", size: 18, ls: 3 }));
srvT.push(mono(856, 350, "/api/*", { size: 18, ls: 1 }));

// ---------------------------------------------------------------- serve.py (centre)
const SX = 580, SY = 420, SW = 440, SH = 200;
srv.push(rect(SX, SY, SW, SH, 16));
srv.push(path_(`M${P(SX, SY + 64)}L${P(SX + SW, SY + 64)}`));
srvT.push(mono(SX + 28, SY + 44, "serve.py", { size: 30, ls: 2, weight: 600 }));
srvT.push(mono(SX + SW - 28, SY + 42, "127.0.0.1:5180", { anchor: "end", size: 18, ls: 1 }));
srvT.push(note(SX + 28, SY + 114, "286 lines of Python,", { size: 30 }));
srvT.push(note(SX + 28, SY + 156, "standard library only", { size: 30 }));
srv.push(arrow(FX + 310, 360, SX - 14, SY + 40, 12));
srvT.push(mono(FX + 330, 330, "SERVES THE FILES", { size: 16, ls: 2 }));

// ---------------------------------------------------------------- the guard (accent)
const GY = SY + SH;
guard.push(path_(`M${P(800, GY + 6)}L${P(800, GY + 92)}`));
guard.push(path_(`M${P(720, GY + 100)}L${P(880, GY + 100)}`));
guard.push(path_(`M${P(784, GY + 70)}L${P(816, GY + 102)}M${P(816, GY + 70)}L${P(784, GY + 102)}`));
guard.push(hatch(720, GY + 100, 160, 16, 8, -50));
guardT.push(note(800, GY + 160, "never forwarded: secrets, raw files, file writes", { anchor: "middle", size: 28 }));
guardT.push(note(856, 386, "only from pages it served", { size: 24 }));

// ---------------------------------------------------------------- XO Space's API (right)
const AX = 1200, AY = 420, AW = 290, AH = 200;
api.push(rect(AX, AY, AW, AH, 16));
api.push(path_(`M${P(AX, AY + 64)}L${P(AX + AW, AY + 64)}`));
api.push(circle(AX + AW - 34, AY + 32, 9));
apiT.push(mono(AX + 26, AY + 44, "XO SPACE API", { size: 22, ls: 3, weight: 600 }));
apiT.push(mono(AX + 26, AY + 110, "XO_API", { size: 20, ls: 2 }));
apiT.push(note(AX + 26, AY + 152, "default 127.0.0.1:5002", { size: 26 }));
api.push(arrow(SX + SW + 14, 486, AX - 14, 486, 12));
api.push(arrow(AX - 14, 560, SX + SW + 14, 560, 12));
apiT.push(mono((SX + SW + AX) / 2, 470, "/api/*", { anchor: "middle", size: 18, ls: 1 }));
apiT.push(mono((SX + SW + AX) / 2, 590, "LIVE EVENTS", { anchor: "middle", size: 16, ls: 2 }));
apiT.push(mono((SX + SW + AX) / 2, 612, "UNBUFFERED", { anchor: "middle", size: 16, ls: 2 }));

writePlate("serve", "No build step: plain files, and serve.py guarding the API", { con, main, det, acc, lbl });
appendKeyed("serve", {
  files: { w: 2.2, items: [...files, ...filesT] },
  nob: { w: 2.2, items: nob },
  srv: { w: 2.4, items: [...srv, ...srvT] },
  guard: { w: 2.8, items: [...guard, ...guardT] },
  api: { w: 2.4, items: [...api, ...apiT] },
});
