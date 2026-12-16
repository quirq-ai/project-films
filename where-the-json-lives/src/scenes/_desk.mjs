// The desk, for 09 to 13: the plate, the umbrella on shelf 3, the drawer that stands on the desk, and
// the cards at their three places (the drawer's, the desk's copy, the shelf check's copy).
import { Art, mono, path_ } from "../../assets/plates/src/ink.mjs";
import { CARD, G } from "../../assets/plates/src/desk-geo.mjs";
import { shut, tag } from "../../assets/plates/src/parts.mjs";
import { card } from "./_card.mjs";
import { own } from "./_mount.mjs";

export { CARD, G };
const [UX, UY, US] = G.umb;

/** The umbrella lying on shelf 3, its tag over the edge. */
export const onShelf = (id) => {
  const u = new Art();
  shut(u, UX, UY, US, { m: "a", d: "a", f: "kf", rot: Math.PI / 2 });
  return `<g id="${id}-umb">${u.svg()}<g id="${id}-utag">${tag(UX - 86, UY + 18, "1042", { s: 0.92, dx: 8, dy: 22 })}</g></g>`;
};
/** Where it lay: the same outline, empty. */
export const gone = (id) => {
  const u = new Art();
  shut(u, UX, UY, US, { m: "gh", d: "none", f: "gh", rot: Math.PI / 2, w: 1.8 });
  return `<g id="${id}-ghost">${u.svg()}</g>`;
};
/** The drawer on the desk: the file. name: what is on its label. */
export const fileBox = (id, name = "1042.json") => {
  const [x, y, w, h] = G.file, cx = x + w / 2;
  return `<g id="${id}-box"><path class="bf" stroke-width="2.4" d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/><path class="d2" stroke-width="1.2" d="M${x + 7} ${y + h - 7}H${x + w - 7}V${y + 7}M${x + 7} ${y + h - 7}V${y + 7}H${x + w - 7}"/><rect class="sf" x="${cx - 92}" y="${y + 23}" width="184" height="46" rx="6" stroke-width="1.9"/>${[-1, 1].map((d) => `<circle class="bf" stroke-width="1.9" cx="${cx + d * 148}" cy="${y + 46}" r="13"/><circle class="d2" stroke-width="1.2" cx="${cx + d * 148}" cy="${y + 46}" r="7"/>`).join("")}${mono(cx, y + 55, name, { a: "middle", size: 26, weight: 600 })}</g>`;
};
export const deskCss = (sc) => `
${sc} .plate-desk path, ${sc} .plate-desk rect, ${sc} .plate-desk circle { stroke-dasharray: none; }
${sc} .plate-desk .K-out { opacity: 0; }
${sc} .over .gh { stroke: var(--link); stroke-dasharray: 7 7; opacity: .75; } ${sc} .over .none { display: none; }
${sc} .grp { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; clip-path: inset(-300px -1500px ${1080 - G.top + 1}px -1500px); }
${sc} .who { position: absolute; height: 37px; text-align: center; font: 600 17px/37px "JetBrains Mono", monospace; letter-spacing: 2.5px; text-indent: 2.5px; white-space: nowrap; border-radius: 6px 6px 0 0; border: 2.2px solid var(--ink); box-sizing: border-box; line-height: 33px; }
${sc} .who.desk { background: color-mix(in oklab, var(--ink) 82%, var(--bg)); color: var(--bg); }
${sc} .who.shelves { background: repeating-linear-gradient(105deg, var(--bg) 0 24px, color-mix(in oklab, var(--ink) 9%, var(--bg)) 24px 33px); color: var(--ink); }
`;
export const deskPlate = (ctx, sc) => own(ctx.plate("desk"), sc);
/** A card at one of the three places. */
export const at3 = (id, where, o = {}) => card(id, { x: CARD[where], y: CARD.y, w: CARD.w, font: CARD.font, lh: CARD.lh, pad: CARD.pad, style: `height:${10 * CARD.lh + 2 * CARD.pad[0] + 4.4}px`, ...o });
/** Where a hand holds a copy: near the bottom of its outer edge. */
export const GRIP = { desk: [CARD.left - 12, CARD.y + 304], shelves: [CARD.right + CARD.w + 12, CARD.y + 304] };
/** A program's name, as a tab on the card it holds. */
export const who = (id, side, x = side === "desk" ? CARD.left : CARD.right + CARD.w - 250, y = CARD.y - 36) => `<div class="who ${side}" id="${id}" style="left:${x}px;top:${y}px;width:250px">${side === "desk" ? "THE DESK" : "THE SHELF CHECK"}</div>`;
