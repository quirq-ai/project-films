// browser: IN THIS BROWSER. Where XO Earth keeps what you save: one localStorage entry, key
// quirq-earth-v1, holding the whole state as JSON (FACTS.md: index @212606 and @222110; the
// value is the one read back live after our save, abridged where marked). Map tiles come in
// as plain GETs from Esri; saving sends nothing (the network log); a project leaves only as a
// GeoJSON file the page builds itself (index `Nt`: a Blob, downloaded as places-to-go.geojson).
// The scene reveals the key, the account line and the export on their words: keyed groups.
//
//   node assets/plates/src/browser.mjs

import { line, circle, rect, path_, arrow, file, mono, note, register, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));


// ---------------------------------------------------------------- the browser window
const BX = 360, BY = 150, BW = 880, BH = 640;
main.push(rect(BX, BY, BW, BH, 18));
main.push(line(BX, BY + 54, BX + BW, BY + 54));
for (let i = 0; i < 3; i++) det.push(circle(BX + 30 + i * 24, BY + 27, 7));
det.push(rect(BX + 120, BY + 13, 560, 28, 14));
lbl.push(mono(BX + 140, BY + 33, "earth-xo-ninqr1a.dev.apps.hello-xo.nl", { size: 15, ls: 1 }));

// ---------------------------------------------------------------- tiles in, from the left
det.push(rect(80, 300, 170, 170, 6));
{
  let d = "";
  for (let i = 1; i < 4; i++) d += `M${P(80 + i * 42.5, 300)}L${P(80 + i * 42.5, 470)}M${P(80, 300 + i * 42.5)}L${P(250, 300 + i * 42.5)}`;
  det.push(path_(d));
}
main.push(arrow(262, 385, 350, 385, 12));
lbl.push(mono(165, 510, "ESRI MAP TILES", { anchor: "middle", size: 18, ls: 4, weight: 500 }));
lbl.push(mono(165, 538, "IN, AS GETS", { anchor: "middle", size: 15, ls: 3 }));

lbl.push(mono(BX + 40, BY + 104, "LOCAL STORAGE · THIS BROWSER ONLY", { size: 17, ls: 4 }));

writePlate("browser", "In this browser: one localStorage key holds every saved place and project", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const KX = BX + 40, KY = BY + 130;
const json = [
  "{",
  '  "saved": ["lauterbrunnen", "sigiriya",',
  '            "kyoto", "santorini"],',
  '  "projects": [{ "name": "Places to go", ...,',
  '    "placeIds": ["lauterbrunnen", "sigiriya",',
  '                 "santorini"] }],',
  '  "customPlaces": [],',
  '  "units": "metric",',
  '  "basemap": "satellite"',
  "}",
];
const key = {
  w: 2.4,
  items: [
    `<rect pathLength="100" x="${KX}" y="${KY}" width="${BW - 80}" height="440" rx="10"/>`,
    mono(KX + 28, KY + 50, "quirq-earth-v1", { size: 28, ls: 1, weight: 500 }),
    `<line pathLength="100" x1="${KX + 28}" y1="${KY + 70}" x2="${KX + BW - 108}" y2="${KY + 70}" stroke-width="1.2"/>`,
    // SVG collapses leading spaces, so the JSON keeps its indent with white-space: pre
    ...json.map((s, i) => mono(KX + 28, KY + 110 + i * 30, s, { size: 18, ls: 0 }).replace("<text ", '<text style="white-space:pre" ')),
  ],
};
const account = {
  w: 2,
  items: [note(BX + BW / 2, BY + BH + 46, "“Saved on this device. No account needed.”", { anchor: "middle", size: 30 })],
};
const exportG = {
  w: 2.4,
  items: [
    arrow(BX + BW + 12, 640, 1388, 640, 12).replace("<path", '<path pathLength="100"'),
    file(1400, 560, 120, 156).replace("<path", '<path pathLength="100"'),
    mono(1460, 750, "places-to-go", { anchor: "middle", size: 16, ls: 1 }),
    mono(1460, 772, ".geojson", { anchor: "middle", size: 16, ls: 1 }),
    mono(1460, 520, "GEOJSON EXPORT", { anchor: "middle", size: 18, ls: 4, weight: 500 }),
  ],
};
appendKeyed("browser", { key, account, export: exportG });
