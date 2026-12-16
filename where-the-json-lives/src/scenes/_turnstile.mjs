// The turnstile on the database's own front, for 12 (and small, for 20). A slot runs across it, and a
// rotor with three arms stands in the middle: whichever way it stands, one side is shut while the
// other is open, so the two programs can only go in one after the other.
import { mono } from "../../assets/plates/src/ink.mjs";

export const TS = { x: 742, y: 652, w: 436, h: 144, cx: 960, cy: 724, slot: 26, disc: 43, arm: 90 };
const { x, y, w, h, cx, cy, slot, disc, arm } = TS;

/** The cabinet: its front, the slot (open at both ends) and its name. */
export const cabinet = (id, name = "SQLite") => `<g id="${id}-cab">
<path class="bf" stroke-width="2.4" d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/>
<path class="d2" stroke-width="1.2" d="M${x + 7} ${cy - slot}V${y + 7}H${x + w - 7}V${cy - slot}M${x + 7} ${cy + slot}V${y + h - 7}H${x + w - 7}V${cy + slot}"/>
<path class="dk" d="M${x + 1} ${cy - slot}H${x + w - 1}V${cy + slot}H${x + 1}Z"/><path stroke-width="2" d="M${x} ${cy - slot}H${x + w}M${x} ${cy + slot}H${x + w}"/>
<rect class="sf" x="${x + 18}" y="${y + 13}" width="112" height="27" rx="4" stroke-width="1.6"/>${mono(x + 74, y + 33, name, { a: "middle", size: 19, weight: 600 })}
${[[x + w - 26, y + 26], [x + 26, y + h - 22], [x + w - 26, y + h - 22]].map(([a, b]) => `<circle class="bf" stroke-width="1.6" cx="${a}" cy="${b}" r="5.5"/><path class="d2" stroke-width="1.2" d="M${a - 3.4} ${b + 2.4}L${a + 3.4} ${b - 2.4}"/>`).join("")}</g>`;
/** The plate in the middle, and the rotor on it. At rest the left is open and the right is shut. */
export const rotor = (id) => `<circle class="bf" stroke-width="2.4" cx="${cx}" cy="${cy}" r="${disc}"/><circle class="d2" stroke-width="1.2" cx="${cx}" cy="${cy}" r="${disc - 6}"/>
<g id="${id}-rot">${[0, 120, 240].map((a) => `<g transform="rotate(${a} ${cx} ${cy})"><path class="sf" stroke-width="2.2" d="M${cx + 8} ${cy - 7.5}H${cx + arm - 8}A7.5 7.5 0 0 1 ${cx + arm - 8} ${cy + 7.5}H${cx + 8}Z"/><path class="d2" stroke-width="1.2" d="M${cx + 24} ${cy + 3}H${cx + arm - 10}"/></g>`).join("")}<circle class="sf" stroke-width="2.4" cx="${cx}" cy="${cy}" r="17"/><circle class="dk" cx="${cx}" cy="${cy}" r="6"/></g>`;
