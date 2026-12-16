// The room on floor 67, enlarged: the same drawing in the same place in 07, 10 and 14, with the
// two lines that tie it to the lit window of the tower.
import { card, MOUNT, ov, box } from "./_world.mjs";
import { hole, HOLE, inHole, MID, ROOMBOX } from "../../assets/plates/src/room-geo.mjs";
export { hole, HOLE, inHole, MID, ROOMBOX };

export const roomCss = (s) => `
${s} .rm { position: absolute; ${box(MOUNT)}; }
${s} .rm .L-main > * { stroke-width: 2.1; }
${s} .rm .L-det > * { stroke-width: 1.2; }
${s} .rm .sheet { fill: color-mix(in oklab, var(--surface) 60%, var(--bg)); }
${s} .rm .tint { fill: var(--link); opacity: .1; }
${s} .cd.blank { border-color: var(--ink2); box-shadow: 0 2px 4px rgba(28,27,24,.12), 0 10px 14px -8px rgba(28,27,24,.4); }
`;
export const wedge = (id) => ov(id, `<path class="c" d="M487,411L594,338"/><path class="c" d="M487,434L594,843"/>`);
export const room = (ctx, id) => `<div class="rm" id="${id}">${ctx.plate("room")}</div>`;
/** A card without a word, in a place. */
export const blanks = (id, skip = [MID]) =>
  Array.from({ length: 25 }, (_, i) => i).filter((i) => !skip.includes(i)).map((i) => card({ id: `${id}${i}`, ...inHole(i), word: "", cls: "blank" })).join("");
