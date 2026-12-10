// cache: FIVE MINUTES. One refresh (22 requests on 10 Dec 2026: 13 GraphQL, 9 REST) lands in
// Next's cache (`"use cache"`), and `cacheLife({ stale: 60, revalidate: 300, expire: 3600 })`
// (src/lib/github.ts:359-360) decides how long it is served: a five-minute dial, with the
// minute browsers may reuse their copy and the hour after which an idle entry expires. Keyed
// groups: K-22 the refresh, K-cache the cache, K-5 the five-minute sweep (the accent), K-bg the
// refresh behind the next visit.
//
//   node assets/plates/src/cache.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, display, writePlate, P, arrowHead, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 1150, CY = 440, R = 190;
const pt = (min, r) => {
  const a = (min / 5) * Math.PI * 2 - Math.PI / 2;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
};
const arc = (m0, m1, r) => {
  const [x0, y0] = pt(m0, r), [x1, y1] = pt(m1, r);
  const large = (m1 - m0) / 5 > 0.5 ? 1 : 0;
  return `M${P(x0, y0)}A${r} ${r} 0 ${large} 1 ${P(x1, y1)}`;
};

// ---------------------------------------------------------------- construction
con.push(centreLine(CX, 200, CX, 690));
con.push(centreLine(910, CY, 1390, CY));
con.push(circle(CX, CY, R + 40));
con.push(centreLine(100, 340, 760, 340));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the dial: five minutes round
main.push(circle(CX, CY, R));
det.push(circle(CX, CY, R - 34));
for (let i = 0; i < 25; i++) {
  const [x0, y0] = pt(i / 5, R), [x1, y1] = pt(i / 5, i % 5 === 0 ? R - 26 : R - 13);
  det.push(line(x0, y0, x1, y1));
}
// the first minute: browsers may reuse their copy
det.push(path_(arc(0, 1, R - 17)));
for (const [m, s] of [[1, "1"], [2, "2"], [3, "3"], [4, "4"]]) {
  const [x, y] = pt(m, R - 52);
  lbl.push(mono(x, y + 6, s, { anchor: "middle", size: 17, ls: 0 }));
}
const [tx, ty] = pt(0, R - 52);
lbl.push(mono(tx, ty + 8, "0", { anchor: "middle", size: 17, ls: 0 }));

// the stale minute, labelled outside the ring
{
  const [x, y] = pt(0.5, R + 10), [x2, y2] = pt(0.5, R + 62);
  det.push(line(x, y, x2, y2));
  lbl.push(mono(x2 + 10, y2 - 6, "STALE · 60 S", { size: 17, ls: 2 }));
  lbl.push(note(x2 + 10, y2 + 22, "browsers may reuse their copy", { size: 21 }));
}

// expire: an idle hour, under the dial
lbl.push(mono(CX, 700, "EXPIRE · 3600 S", { anchor: "middle", size: 17, ls: 2 }));
lbl.push(note(CX, 730, "no visit for an hour: the next one waits for fresh data", { anchor: "middle", size: 21 }));

// the code it comes from
lbl.push(mono(800, 808, "cacheLife({ stale: 60, revalidate: 300, expire: 3600 })", { anchor: "middle", size: 17, ls: 0.5 }));
lbl.push(mono(800, 836, "src/lib/github.ts:360", { anchor: "middle", size: 14, ls: 1 }));

writePlate("cache", "Five minutes: one refresh, cached, refreshed behind the next visit", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};

// K-22: one refresh, 22 requests (13 GraphQL above, 9 REST below)
{
  const items = [rect(96, 250, 330, 250, 12)];
  for (let i = 0; i < 13; i++) items.push(rect(118 + i * 23, 300, 16, 30, 3));
  for (let i = 0; i < 9; i++) items.push(rect(118 + i * 23, 372, 16, 30, 3));
  items.push(mono(118, 292, "GRAPHQL 13", { size: 14, ls: 1.5 }));
  items.push(mono(118, 364, "REST 9", { size: 14, ls: 1.5 }));
  items.push(display(261, 476, "22 requests", { anchor: "middle", size: 46 }));
  items.push(mono(261, 232, "ONE REFRESH · 10 DEC 2026", { anchor: "middle", size: 15, ls: 2 }));
  groups["22"] = { w: 2.2, items };
}

// K-cache: Next's cache, a drum
{
  const x = 640, y0 = 290, y1 = 430, rx = 100, ry = 26;
  groups.cache = {
    w: 2.6,
    items: [
      path_(`M${P(436, 375)}L${P(528, 375)}` + arrowHead(528, 375, 0, 12)),
      `<ellipse cx="${x}" cy="${y0}" rx="${rx}" ry="${ry}"/>`,
      path_(`M${P(x - rx, y0)}L${P(x - rx, y1)}M${P(x + rx, y0)}L${P(x + rx, y1)}`),
      path_(`M${P(x - rx, y1)}A${rx} ${ry} 0 0 0 ${P(x + rx, y1)}`),
      path_(`M${P(x - rx, y0 + 48)}A${rx} ${ry} 0 0 0 ${P(x + rx, y0 + 48)}`),
      mono(x, 500, "CACHED", { anchor: "middle", size: 19, ls: 4 }),
      mono(x, 528, '"use cache"', { anchor: "middle", size: 15, ls: 0.5 }),
      path_(`M${P(744, 375)}L${P(CX - R - 14, 375)}` + arrowHead(CX - R - 14, 375, 0, 12)),
    ],
  };
}

// K-5: the five-minute sweep (accent), its numeral and its name
groups["5"] = {
  w: 3.4,
  items: [
    path_(arc(0, 2.5, R) + arc(2.5, 4.999, R).replace(/^M[^A]+/, "")),
    display(CX, CY + 20, "5 min", { anchor: "middle", size: 76 }),
    mono(CX, CY + 62, "REVALIDATE · 300 S", { anchor: "middle", size: 16, ls: 2 }),
  ],
};

// K-bg: after five minutes, the next visit gets the cached copy and starts a refresh behind it
{
  const [x0, y0] = pt(4.6, R + 14);
  groups.bg = {
    w: 2.6,
    items: [
      curveArrow(x0 - 6, y0 - 8, 860, 120, 664, 258, 13),
      note(820, 112, "refreshed in the background,", { anchor: "middle", size: 23 }),
      note(820, 140, "behind the next visit", { anchor: "middle", size: 23 }),
    ],
  };
}
appendKeyed("cache", groups);
