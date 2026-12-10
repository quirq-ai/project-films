// address: ONE ADDRESS. Where the key xo saved may go (FACTS.md, F09): one route, in the
// accent, to the approved Launchpad address (client.py:154-160, sent as Authorization: Bearer,
// client.py:199-200); three routes that stop at the NEVER line: a redirect (not followed, no
// credentials forwarded, client.py:177-179 and 215-216), Docker (variables ending in KEY,
// TOKEN, PASSWORD or SECRET removed, cli.py:389-393; output.py:1), your screen ([redacted],
// client.py:163-174, 210, 231; cli.py:31-32). K-1 the approved route; K-2 the line and the
// redirect; K-3 Docker; K-4 the screen.
//
//   node assets/plates/src/address.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatchCircle } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const KEY = { x: 250, y: 520 };
const STOP = 880; // the NEVER line
const GX = 920; // the stopped things
const LX = 1066; // their labels

// ---------------------------------------------------------------- construction
con.push(circle(KEY.x, KEY.y, 92));
con.push(centreLine(110, KEY.y, 470, KEY.y));
con.push(centreLine(KEY.x, 410, KEY.x, 604));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the key
main.push(circle(KEY.x - 40, KEY.y, 44));
det.push(circle(KEY.x - 40, KEY.y, 15));
det.push(hatchCircle(KEY.x - 40, KEY.y, 36, 9));
main.push(path_(`M${P(KEY.x + 4, KEY.y - 12)}L${P(KEY.x + 170, KEY.y - 12)}L${P(KEY.x + 170, KEY.y + 12)}L${P(KEY.x + 4, KEY.y + 12)}`));
main.push(path_(`M${P(KEY.x + 120, KEY.y + 12)}L${P(KEY.x + 120, KEY.y + 40)}L${P(KEY.x + 136, KEY.y + 40)}L${P(KEY.x + 136, KEY.y + 12)}`));
main.push(path_(`M${P(KEY.x + 148, KEY.y + 12)}L${P(KEY.x + 148, KEY.y + 30)}L${P(KEY.x + 162, KEY.y + 30)}L${P(KEY.x + 162, KEY.y + 12)}`));
lbl.push(mono(KEY.x + 20, KEY.y + 122, "THE KEY xo SAVED", { anchor: "middle", size: 22, ls: 3, weight: 500 }));
lbl.push(mono(KEY.x + 20, KEY.y + 154, "ak_…", { anchor: "middle", size: 22, ls: 1 }));

// ---------------------------------------------------------------- the approved address
{
  const x = 1252;
  main.push(rect(x - 72, 150, 144, 44, 7));
  main.push(rect(x - 72, 204, 144, 44, 7));
  for (const y of [172, 226]) {
    det.push(circle(x - 50, y, 4.5));
    det.push(line(x - 30, y, x + 50, y));
  }
  lbl.push(mono(x, 292, "THE APPROVED ADDRESS", { anchor: "middle", size: 22, ls: 3, weight: 500 }));
  lbl.push(mono(x, 324, "launchpad-beta-api.xo.builders", { anchor: "middle", size: 20, ls: 0.5 }));
  lbl.push(note(x, 358, "the default, or one auth login approved", { anchor: "middle", size: 22 }));
}

writePlate("address", "One address: where the key goes, and the three places it never goes", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the keyed groups
// a stopped route: from the key to the NEVER line at y, a bar across it, then the thing
function stopped(y, glyph, title, sub) {
  const sx = KEY.x + 186, sy = KEY.y + (y === KEY.y ? 0 : 0);
  const d = y === KEY.y ? `M${P(sx, y)}L${P(STOP - 14, y)}` : `M${P(sx, sy)}L${P(sx + 60, sy)}Q${P(sx + 110, sy)} ${P(sx + 110, sy + Math.sign(y - sy) * 50)}L${P(sx + 110, y - Math.sign(y - sy) * 50)}Q${P(sx + 110, y)} ${P(sx + 160, y)}L${P(STOP - 14, y)}`;
  return [
    path_(d),
    path_(`M${P(STOP - 14, y - 22)}L${P(STOP - 14, y + 22)}M${P(STOP - 4, y - 22)}L${P(STOP - 4, y + 22)}`),
    ...glyph,
    mono(LX, y - 6, title, { size: 22, ls: 3, weight: 500 }),
    note(LX, y + 28, sub, { size: 23 }),
  ];
}

const groups = {
  1: {
    w: 3.2,
    items: [
      path_(`M${P(KEY.x + 186, KEY.y - 30)}C${P(520, 300)} ${P(820, 200)} ${P(1158, 200)}` + arrowHead(1158, 200, 0, 14)),
      mono(1010, 172, "Authorization: Bearer ak_…", { anchor: "end", size: 21, ls: 0.5 }),
    ],
  },
  2: {
    items: [
      centreLine(STOP + 6, 430, STOP + 6, 840),
      mono(STOP + 6, 418, "NEVER", { anchor: "middle", size: 22, ls: 5, weight: 600 }),
      ...stopped(KEY.y, [
        rect(GX, KEY.y - 32, 118, 64, 8),
        path_(`M${P(GX + 92, KEY.y + 10)}L${P(GX + 92, KEY.y - 8)}Q${P(GX + 92, KEY.y - 20)} ${P(GX + 80, KEY.y - 20)}L${P(GX + 30, KEY.y - 20)}` + arrowHead(GX + 30, KEY.y - 20, Math.PI, 9)),
        mono(GX + 52, KEY.y + 18, "3xx", { anchor: "middle", size: 19, ls: 1 }),
      ], "A REDIRECT", "not followed; the key is not forwarded"),
    ],
  },
  3: {
    items: stopped(656, [
      rect(GX, 624, 118, 64, 6),
      path_([0, 1, 2, 3, 4].map((i) => `M${P(GX + 22 + i * 18.5, 634)}L${P(GX + 22 + i * 18.5, 678)}`).join("")),
    ], "DOCKER", "keys stripped from its environment"),
  },
  4: {
    items: stopped(792, [
      rect(GX, 760, 118, 64, 8),
      line(GX, 778, GX + 118, 778),
      mono(GX + 59, 806, "[redacted]", { anchor: "middle", size: 15, ls: 0 }),
    ], "YOUR SCREEN", "[redacted] in answers and errors"),
  },
};
appendKeyed("address", groups);
