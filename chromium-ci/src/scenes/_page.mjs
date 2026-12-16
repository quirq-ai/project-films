// The page: our own, "Your order", in real Chrome (lab/run.mjs, lab/shots/). Frames 01 and 15 show
// it in the same place, through the same glass, so that only the cursor is different. 13 shows it
// small. The pictures are 1600 by 920 for a page of 800 by 460 points; the cursor in them is one
// point wide, which nobody would see in a film, so a magnifier stands beside the page, with the same
// click taken closer (lab/lens.mjs).

import { LENS } from "../../assets/plates/src/lens-geo.mjs";

const r = (n) => Math.round(n * 10) / 10;
/** The part of the picture that is shown, and the cursor in it (x, top, bottom), in its own dots. */
const CROP = { x: 60, y: 80, w: 1340, h: 710 }, CUR = { x: 363, y0: 652, y1: 722 };
const BOX = { x: 112, y: 620, w: 1240, h: 133 };
export const PG = { x: 130, y: 218, w: 980 };
PG.s = PG.w / CROP.w;
PG.h = Math.round(CROP.h * PG.s);
/** A place in the picture, on the screen. */
export const onPage = (x, y) => [r(PG.x + (x - CROP.x) * PG.s), r(PG.y + (y - CROP.y) * PG.s)];
export const CURSOR = onPage(CUR.x, (CUR.y0 + CUR.y1) / 2);
export const FIELD = (() => { const [x, y] = onPage(BOX.x, BOX.y); return { x, y, w: r(BOX.w * PG.s), h: r(BOX.h * PG.s) }; })();
export const GLASS = { x: 1462, y: 420 };

const img = (ctx, file, s, dx, dy, id = "", cls = "") => `<img${id ? ` id="${id}"` : ""} class="pgi ${cls}" src="${ctx.capture(file)}" alt="" style="width:${r(1600 * s)}px;left:${r(dx)}px;top:${r(dy)}px">`;
/** A window on the page at x, y, w wide. cursor: the picture that has one, laid over the quiet one. */
export const page = (ctx, p, { quiet, cursor = null, x = PG.x, y = PG.y, w = PG.w }) => {
  const s = w / CROP.w, at = [s, -CROP.x * s, -CROP.y * s];
  return `<div class="mount pgm" id="${p}-page" style="left:${x}px;top:${y}px;width:${w}px;height:${r(CROP.h * s)}px"><div class="shot">${img(ctx, quiet, ...at)}${cursor ? img(ctx, cursor, ...at, "", "cur") : ""}</div></div>`;
};
/**
 * The glass. It shows the same click taken closer (lab/lens.mjs: 425 dots for 85 points, cursor in
 * the middle), dot for dot.
 */
export const glass = (ctx, p, { quiet, cursor = null }) => {
  const pic = (file, cls) => `<img class="pgi ${cls}" src="${ctx.capture(file)}" alt="" style="width:425px;left:${LENS.r - 212.5}px;top:${LENS.r - 212.5}px">`;
  return `<div class="lens" id="${p}-lens" style="left:${GLASS.x}px;top:${GLASS.y}px"><div class="see" style="left:${-LENS.r}px;top:${-LENS.r}px;width:${LENS.r * 2}px;height:${LENS.r * 2}px">${pic(quiet, "")}${cursor ? pic(cursor, "cur") : ""}</div><div class="pl" style="left:${LENS.box.x}px;top:${LENS.box.y}px;width:${LENS.box.w}px;height:${LENS.box.h}px">${ctx.plate("lens")}</div></div>`;
};
/** The small ring on the page, and the line that leads from it round the page to the glass. */
export const lead = (p) => {
  const [cx, cy] = CURSOR, low = PG.y + PG.h + 27, side = PG.x + PG.w + 42;
  return `<svg class="callouts" id="${p}-lead" viewBox="0 0 1920 1080"><circle pathLength="100" id="${p}-ring" cx="${cx}" cy="${cy}" r="36"/><path pathLength="100" id="${p}-line" d="M${cx} ${cy + 36}V${low - 10}Q${cx} ${low} ${cx + 10} ${low}H${side - 10}Q${side} ${low} ${side} ${low - 10}V${GLASS.y + 10}Q${side} ${GLASS.y} ${side + 10} ${GLASS.y}H${GLASS.x - LENS.r - 14}"/></svg>`;
};
/** A plain arrow, as on any computer; its point is at 0, 0. */
export const pointer = (p) => `<svg class="ptr" id="${p}-ptr" viewBox="-3 -3 34 46" width="34" height="46"><path d="M0 0V31L7.6 24.2L12.6 36.4L18 34.1L13 22.2H23Z"/></svg><div class="png" id="${p}-ping"></div>`;

export const pageCss = (sc) => `
${sc} .pgm { background: #fff; }
${sc} .pgm .shot { background: #fff; }
${sc} img.pgi { position: absolute; display: block; height: auto; max-width: none; }
${sc} .lens, ${sc} .lens .see, ${sc} .lens .pl { position: absolute; }
${sc} .lens .see { overflow: hidden; border-radius: 50%; background: #fff; }
${sc} .lens .see::after { content: ""; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 0 34px 6px rgba(28,27,24,.2); }
${sc} .lens .pf { fill: var(--surface); }
${sc} .lens .pl { filter: drop-shadow(0 18px 18px rgba(28,27,24,.22)); }
${sc} .ptr { position: absolute; left: -3px; top: -3px; overflow: visible; filter: drop-shadow(0 3px 3px rgba(0,0,0,.28)); }
${sc} .ptr path { fill: #111; stroke: #fff; stroke-width: 2.4; stroke-linejoin: round; }
${sc} .png { position: absolute; left: -34px; top: -34px; width: 68px; height: 68px; border: 3.5px solid var(--link); border-radius: 50%; box-sizing: border-box; }
`;
