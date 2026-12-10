// Shared by the Notebook Chess scenes.
//
// Captures (assets/captures, FACTS.md) come in two shapes: full pages (1600 x 1000 at 1x, the
// @2x file 3200 wide) and the 2x move sequences, which are clips of the page region x 300 to
// 1380, y 20 to 820 (1080 wide at 1x). mount() crops either into a mount: CROP is in the
// image's 1x pixels, M is the mount on screen (x, y, w; the height follows). X and Y map image
// pixels to screen pixels for callouts. The camera moves the inner .cam, never the mount.
//
// Page geometry, measured on the live page at 1600 x 1000 (scratchpad/nc/logs/log-rects.json):
// the board canvas sits at (328, 126), 640 px; pad 37 (app.js:65-74: size * 0.058); cell 70.75;
// the scoresheet rows are 29 px apart from y 155; the sidebar below them moves down 29 px a row.

export function mount(ctx, file, CROP, M, { id, iw = 1600, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(iw * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0">${files.map((f, i) => img(f, `im im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** The clips' origin on the page: page (x, y) is clip (x - 300, y - 20). */
export const CLIP = { x: 300, y: 20 };

/** Centre of a square on the page, e.g. sq("e4"); flipped when the board is turned. */
export const GRID = { x: 365, y: 163, cell: 70.75 };
export function sq(name, flipped = false) {
  const f = name.charCodeAt(0) - 97, r = +name[1];
  const col = flipped ? 7 - f : f, row = flipped ? r - 1 : 8 - r;
  return [GRID.x + (col + 0.5) * GRID.cell, GRID.y + (row + 0.5) * GRID.cell];
}

/** Sidebar boxes on the page for a scoresheet of R rows (ceil(plies / 2)). */
export function side(R) {
  const mh = Math.min(29 * R - 1, 268);
  const taken = 155 + mh + 26, set = taken + 158;
  return {
    row: (i) => 155 + 29 * i,
    taken,
    set,
    skill: [1256, set + 32, 106, 28],
    side: [1295, set + 69, 67, 28],
    newgame: [1042, set + 111, 104, 35],
    undo: [1155, set + 111, 101, 35],
    flip: [1265, set + 111, 56, 35],
    thinking: [1042, set + 152, 320, 19],
  };
}

/** Plate placement shared by the plate scenes: 1600 x 1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** CSS every plate scene adds: keyed groups in ink, their text unstroked. */
export const plateCss = (id) => `
#s${id} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s${id} .plate-svg .K { color: var(--ink); }
#s${id} .plate-svg .K text { fill: var(--ink2); stroke: none; }
`;
