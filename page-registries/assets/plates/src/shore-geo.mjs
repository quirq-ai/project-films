// Where everything on the plan of the shore is, in the plan's own pixels (1060 x 668), from the
// map's data (shore-data.json). The plan keeps this place and this scale in every frame.
import fs from "node:fs";
const DATA = JSON.parse(fs.readFileSync(new URL("./shore-data.json", import.meta.url), "utf8"));

export const PW = 1060, PH = 668, M = 11; // the sheet and its border
export const S = 1.95, X0 = -126, Y0 = 43; // pixels a metre, and the metres at the sheet's corner
export const px = ([x, y]) => [Math.round((x - X0) * S * 10) / 10, Math.round((y - Y0) * S * 10) / 10];
const all = (l) => l.map((p) => p.map(px));

export const COAST = all(DATA.coast);
export const ROADS = DATA.roads.map(({ k, p }) => ({ k, p: p.map(px) }));
export const FAMOUS_ID = 555763409;
export const BUILDINGS = DATA.buildings.map(({ id, p }) => ({ id, p: p.map(px) }));
export const STREAMS = all(DATA.streams);
export const PONDS = all(DATA.ponds);
export const WOOD = all(DATA.wood);
export const TREES = DATA.trees.map(px);
export const BENCHES = DATA.benches.map(px).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
export const TOILETS = DATA.toilets.map(px);
export const FENCE_GATES = DATA.fence_gates.map(px);
export const LANTERNS = DATA.lanterns.map(px);
export const RECORDS = DATA.records.map(px); // the middle of every record on the sheet
export const ROAD = px(DATA.road_gate), FAMOUS = px(DATA.famous_gate);
export const CREDIT = DATA.credit;

/** The two names that are always there: text, end of the line of type, and the stroke to the gate. */
export const NAMES = {
  road: { text: "THE GATE ON THE ROAD", x: 762, y: 88, from: [772, 83], to: [ROAD[0] - 21, ROAD[1] - 5] },
  famous: { text: "THE FAMOUS GATE", x: 438, y: 170, from: [448, 165], to: [FAMOUS[0] - 17, FAMOUS[1] - 4] },
};

/** Where the six benches' signs go. Two pairs stand under two metres apart, so their signs are set
 *  a little aside, each on a short line to its own place: [place, sign]. */
export const BENCH_SIGNS = [[0, 0], [17, -18], [-25, 22], [14, 30], [-23, 24], [24, 14]].map(([dx, dy], i) => [BENCHES[i], [+(BENCHES[i][0] + dx).toFixed(1), +(BENCHES[i][1] + dy).toFixed(1)]]);
