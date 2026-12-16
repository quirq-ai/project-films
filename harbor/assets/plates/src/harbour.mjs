// Plate "harbour": a registry. An open shed on the same quay, with eight bays for a team's
// images. An image is a parcel tied with string, the same parcel wherever it stands.
import { P, hatch, path_, writePlate, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DECK, PARCEL, parcel } from "./stage-geo.mjs";

const X0 = 1010, X1 = 1790, EAVES = 452, SHELF = 617, BAY = (X1 - X0) / 4;
const mono = (x, y, s, size, ls = 0, w = 500) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" letter-spacing="${ls}" font-weight="${w}" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${s}</text>`;

let seams = "", roofShade = "", posts = "";
for (let i = 1; i < 26; i++) { const u = i / 26; seams += `M${P(1052 + u * 696, 374)}L${P(992 + u * 816, EAVES)}`; }
for (let i = 0; i < 70; i++) { const u = rand(i, 5), v = rand(i, 6) ** 2, xa = 1052 - 60 * (1 - v) + u * (696 + 120 * (1 - v)); roofShade += `M${P(xa, EAVES - 4 - v * 60)}h${(6 + rand(i, 7) * 16).toFixed(0)}`; }
for (let i = 1; i < 4; i++) posts += `M${X0 + BAY * i - 4},${EAVES + 10}V${DECK}M${X0 + BAY * i + 4},${EAVES + 10}V${DECK}`;
writePlate("harbour", "An open shed on the quay: a registry, with a bay for each project", {
  main: [
    path_(`M990,${EAVES}L1050,372H1750L1810,${EAVES}Z`), path_(`M990,${EAVES}V${EAVES + 10}H1810V${EAVES}`),
    path_(`M${X0},${EAVES + 10}V${DECK}`), path_(`M${X1},${EAVES + 10}V${DECK}`), path_(`M${X0},${SHELF}H${X1}`), path_(`M${X0},${SHELF + 8}H${X1}`), path_(posts),
  ],
  det: [path_(seams), path_(roofShade), path_(`M${X0 + 8},${EAVES + 10}V${DECK}M${X1 - 8},${EAVES + 10}V${DECK}`),
    ...[0, 1, 2, 3].flatMap((c) => [hatch(X0 + BAY * c + 12, EAVES + 12, BAY - 24, 11, 8, -45), hatch(X0 + BAY * c + 12, SHELF + 10, BAY - 24, 11, 8, -45)])],
});
const bay = (c, r) => [X0 + BAY * c + (BAY - PARCEL.w - 12) / 2, r ? DECK : SHELF];
appendKeyed("harbour", {
  sign: { w: 2.4, items: [`<rect class="tagbox" x="1262" y="330" width="276" height="62" rx="4"/>`, `<path stroke-width="1.6" d="M1290,392V404M1510,392V404"/>`, `<rect stroke-width="1" x="1268" y="336" width="264" height="50" rx="2"/>`, mono(1405, 372, "HARBOR", 31, 10)] },
  others: { w: 1.6, items: [[0, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]].map(([c, r]) => `<g class="o">${parcel(...bay(c, r))}</g>`) },
  beacon: { w: 1.6, items: [parcel(...bay(1, 0), "beacon:1.0")] },
  dev: { w: 1.8, items: [`<path stroke-width="1.4" d="M${X0 + BAY * 1.5 - 40},${EAVES + 10}v5M${X0 + BAY * 1.5 + 40},${EAVES + 10}v5"/>`, `<rect class="tagbox" x="${X0 + BAY * 1.5 - 62}" y="${EAVES + 15}" width="124" height="27" rx="3"/>`, mono(X0 + BAY * 1.5, EAVES + 35, "dev", 20)] },
});
