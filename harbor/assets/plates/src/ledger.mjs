// Plate "ledger": the database. The harbour master's ledger stands open on the quay, always in
// the same place. One row for each file, one column for each project; what is written in it is
// the scene's (src/scenes/_stage.mjs), because that is what changes.
import { P, writePlate, path_, rect } from "./lib.mjs";
import { BOOK, COL, DECK, ROW, SUM_Y } from "./stage-geo.mjs";

const { x, y, w, h } = BOOK, r = x + w, b = y + h, SP = x + 24;
// the cover, behind the page, standing on the quay
const cover = [rect(x - 10, y - 9, w + 20, DECK - y + 9, 7)];
const page = [rect(x, y, w, h, 2)];
let stitches = "", edges = "", corner = "";
for (let i = 0; i < 10; i++) stitches += `M${P(x + 5, y + 22 + i * 44)}H${SP - 5}`;
for (const [dx, t, u] of [[4, 5, 3], [7, 9, 8]]) edges += `M${P(r - dx, y + t)}V${b - u}`;
for (const [cx, cy, sx, sy] of [[x - 10, y - 9, 1, 1], [r + 10, y - 9, -1, 1]]) corner += `M${P(cx + sx * 34, cy)}L${P(cx, cy + sy * 34)}`;
const mid = 16, R = r - 14, L = SP + 6;
const rules = [`M${P(L, ROW.top)}H${R}`, `M${P(L, SUM_Y)}H${R}`, `M${P(L, SUM_Y + 4)}H${R}`];
let thin = "";
for (let i = 1; i < 4; i++) thin += `M${P(L, ROW.top + ROW.h * i)}H${R}`;
thin += `M${P(L, SUM_Y + 56)}H${R}`;
const cols = [COL.dev.x0 - 4, COL.dev.x1 + 1].map((q) => path_(`M${P(q, y + mid)}V${SUM_Y + 56}`));
writePlate("ledger", "The harbour master's ledger: a row for each file, a column for each project", {
  main: [...cover, ...page, path_(`M${P(SP, y)}V${b}`)],
  det: [...rules.map((d) => path_(d)), path_(thin), ...cols, path_(stitches), path_(edges), path_(corner)],
});
