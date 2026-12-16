// Plate "sheet": the tool's map, a sheet on a roller like a school map. Only the paper, the roller and
// the batten are engraved here; the twelve marks and the lines between them change from frame to
// frame, so the stage draws them (src/scenes/_stage.mjs), in places from town-geo.mjs.
import { P, path_, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { SHEET } from "./town-geo.mjs";

const { x, y, w, h } = SHEET, L = (d, sw, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${sw}" d="${d}"/>`;

// the paper: a clean edge, a second line inside it, folds, and the survey's small crosses
let folds = "", cross = "", edge = "";
for (const q of [1 / 3, 2 / 3]) folds += `M${P(x + w * q, y + 12)}V${y + h - 6}`;
folds += `M${P(x + 4, y + h * 0.52)}H${x + w - 4}`;
for (let i = 1; i < 12; i++) for (let j = 1; j < 10; j++) { const cx = x + (w * i) / 12, cy = y + 24 + ((h - 24) * j) / 10; cross += `M${P(cx - 3, cy)}h6M${P(cx, cy - 3)}v6`; }
for (let i = 0; i < 64; i++) edge += `M${P(x + w - 1 - rand(i, 3) * 2, y + 22 + (i * (h - 30)) / 64)}h${(-3 - rand(i, 4) * 6).toFixed(1)}`;

// the roller: a turned rod with a knob at each end, the paper wound round it
let grain = "", wound = "";
for (let i = 0; i < 46; i++) { const gx = x - 4 + rand(i, 8) * (w - 20), gy = y - 7 + rand(i, 9) * 12; grain += `M${P(gx, gy)}h${(8 + rand(i, 10) * 26).toFixed(1)}`; }
for (let i = 0; i < 3; i++) wound += `M${P(x - 1, y + 9 + i * 2.6)}H${x + w + 1}`;
const knob = (s) => { const kx = s < 0 ? x - 8 : x + w + 8; return `M${P(kx, y - 7)}h${s * 8}v13h${-s * 8}M${P(kx + s * 8, y - 4)}q${P(s * 4, -5)} ${P(s * 9, -2)}q${P(s * 7, 5.5)} 0,11q${P(-s * 5, 3)} ${P(-s * 9, -2)}`; };

writePlate("sheet", "A sheet on a roller: the map a tool keeps of who uses whom", {
  con: [L(folds, 1), L(cross, 0.9)],
  main: [path_(`M${P(x, y + 12)}V${y + h}H${x + w}V${y + 12}`)],
  det: [L(`M${P(x + 6, y + 18)}V${y + h - 10}H${x + w - 6}V${y + 18}`, 0.9), L(edge, 0.8)],
});
appendKeyed("sheet", {
  batten: { w: 1.8, items: [`<rect class="wood" x="${x - 6}" y="${y + h - 5}" width="${w + 12}" height="11" rx="3"/>`, L(`M${P(x + 8, y + h)}h60M${P(x + 110, y + h + 2)}h120M${P(x + 300, y + h)}h70M${P(x + 420, y + h + 2)}h150`, 0.8), `<circle cx="${x + w / 2}" cy="${y + h + 12}" r="6"/>`] },
  roll: { w: 1.9, items: [`<rect class="wood" x="${x - 8}" y="${y - 10}" width="${w + 16}" height="19" rx="4"/>`, L(knob(-1), 1.8, "wood"), L(knob(1), 1.8, "wood"), L(grain, 0.8), L(wound, 0.9)] },
});
