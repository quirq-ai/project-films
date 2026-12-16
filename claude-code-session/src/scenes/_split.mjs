// One picture for frames 14 and 15: the notebook in the middle, a lamp and a window at each side,
// and the line of the talk, which parts in two. Frame 15 starts where 14 ended.
import { BOOK2, DESK2, DROP, FORK, LAMPK, LAMPS, WIN } from "../../assets/plates/src/split-geo.mjs";
import { lamp } from "../../assets/plates/src/objects.mjs";
import { beam, box, glass, labPx, lines, name, pl, X, Y } from "./_kit.mjs";
import { BLUE, BLUE_DONE, MAP, MAP_DONE } from "./_lab.mjs";

const B = BOOK2, r = B.x + B.w - 1, b = B.y + B.h - 1;
const MOUTHS = LAMPS.map((l) => lamp(l.x, DESK2, { k: LAMPK, dir: l.dir, tilt: 36, reach: [-42, 246, 26, 500] }).mouth);
const FAR = [[[r, B.y + 1], [r, b], [B.x + 120, b]], [[B.x + 1, B.y + 1], [B.x + 1, b], [r - 120, b]]];
const DROPM = { a: [DROP.x - 78, DROP.y + 58], b: [DROP.x + 78, DROP.y + 58], bulb: [DROP.x, DROP.y + 64], r: 22 };
export const splitCss = (sc) => `
${sc} .plate-svg .K-follow { color: var(--link); }
${sc} .plate-svg .K-drop, ${sc} .plate-svg .K-drop2 { color: var(--ink); }
${sc} .glass .body { padding: 12px 18px 0 20px; }
${sc} .glass .ln.says { margin-top: 10px; }
${sc} .lab.knows { font-size: 42px; line-height: 50px; }
`;
const LIGHT = { r: 700, a: 0.4, b: 0.03 };
export const split = (ctx, p, { third = false } = {}) => `
<div class="sheet" id="${p}-sheet" style="${box(B.x, B.y, B.w, B.h)}"></div>
${beam(`${p}-b0`, MOUTHS[0], FAR[0], LIGHT)}${beam(`${p}-b1`, MOUTHS[1], FAR[1], LIGHT)}
${third ? beam(`${p}-b2`, DROPM, [[r - 60, b], [B.x + 60, b]], { r: 700, a: 0.48, b: 0.04 }) : ""}
${pl(ctx, "split")}
${name(`${p}-name`, 542, B.y + 22, { big: 38, small: 15 })}
${labPx(`${p}-t0`, X(FORK.left) - 22, Y(FORK.next) + 20, BLUE, { at: "c", cls: "say" })}
${labPx(`${p}-t1`, X(FORK.right) + 22, Y(FORK.next) + 20, MAP, { at: "c", cls: "say" })}
${[[BLUE, BLUE_DONE], [MAP, `${MAP_DONE} ...`]].map(([a, c], i) => glass(`${p}-w${i}`, box(WIN.x[i], WIN.y, WIN.w, WIN.h), "claude &nbsp;~/party", lines([["ask", a, `${p}-q${i}`], ["says", c, `${p}-y${i}`]]))).join("")}
${[0, 1].map((i) => labPx(`${p}-no${i}`, i ? X(1600) : X(0), Y(WIN.y + WIN.h) + 14, "NO WARNING", { at: i ? "r" : "l", cls: "" })).join("")}
${labPx(`${p}-code`, X(800), 218, "IN A TERMINAL.<br>VS CODE ASKS FIRST", { at: "c", cls: "" })}`;
export const LAMP_IDS = (p) => [0, 1].map((i) => [`#${p}-b${i}`, `.K-rays${i}`]);
