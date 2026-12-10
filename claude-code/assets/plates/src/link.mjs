// link: THE CONNECT LINK (scene 10). The link the LOCAL RUN printed, its token cut to three
// characters, in an address bar: everything before the # is what the browser asks the
// container for; the token after it is never sent (a fragment is not sent in requests or
// Referer headers, README.md:37-38; server.mjs:118). Under it, the request itself, GET /connect,
// with no token in it. The bottom stays empty for the page's capture, which scene 10 mounts
// there ("This link is not valid.", server.mjs:140).
// Keyed groups: tok (the token), ba and bb (the two brackets and their notes), rq (the request).
//
//   node assets/plates/src/link.mjs

import { W, H, rect, path_, centreLine, register, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the address bar and the link
const SIZE = 54, CW = SIZE * 0.6;
const A = "http://localhost:8080/connect", T = "#c4o…";
const X0 = 800 - ((A.length + T.length) * CW) / 2, XB = X0 + A.length * CW, XE = XB + T.length * CW;
const BASE = 210;
main.push(rect(X0 - 56, 146, XE - X0 + 112, 90, 45));
con.push(centreLine(60, 191, X0 - 76, 191));
con.push(centreLine(XE + 76, 191, 1540, 191));
const text = (x, s, cls) => `<text x="${x.toFixed(1)}" y="${BASE}" font-size="${SIZE}" letter-spacing="0" class="mono ${cls}" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${s}</text>`;
lbl.push(text(X0, A, "url"));

writePlate("link", "The CONNECT link: the address is sent, the token after the # never is", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const BY = 262, MA = (X0 + XB) / 2, MB = (XB + XE) / 2;
appendKeyed("link", {
  tok: { w: 2, items: [text(XB, T, "url")] },
  ba: {
    w: 2,
    items: [path_(`M${P(X0 + 2, BY - 12)}L${P(X0 + 2, BY)}L${P(XB - 6, BY)}L${P(XB - 6, BY - 12)}`), note(MA, BY + 50, "sent in the request", { anchor: "middle", size: 30 })],
  },
  bb: {
    w: 3,
    items: [path_(`M${P(XB + 4, BY - 12)}L${P(XB + 4, BY)}L${P(XE - 2, BY)}L${P(XE - 2, BY - 12)}`), note(MB, BY + 50, "never sent", { anchor: "middle", size: 30 })],
  },
  rq: {
    w: 2.4,
    items: [
      path_(`M${P(MA, BY + 72)}L${P(MA, 382)}` + arrowHead(MA, 382, Math.PI / 2, 12)),
      rect(MA - 150, 390, 300, 70, 12),
      `<text x="${MA.toFixed(1)}" y="436" text-anchor="middle" font-size="30" letter-spacing="0" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">GET /connect</text>`,
    ],
  },
});
