// A sheet of paper laid over the rooms or over the cabinet's table (frames 13 to 16): a title, a
// rule under it, and what the frame writes on it.

import { CORE } from "../../assets/plates/src/geo.mjs";

export const OVER_ROOMS = { x: 812, y: 213, w: 984, h: 520 };
export const ON_TABLE = { x: CORE.x, y: CORE.y, w: CORE.w, h: CORE.b - CORE.y };
export const panelCss = (sc) => `
${sc} .pn { position: absolute; box-sizing: border-box; border: 2.2px solid var(--ink); border-radius: 12px; background: var(--surface); z-index: 3; }
${sc} .pn .hd { position: absolute; left: 22px; right: 22px; top: 12px; height: 38px; display: flex; justify-content: space-between; align-items: baseline; font: var(--display-w) 37px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .pn .hd span:last-child:not(:first-child) { color: var(--link); }
${sc} .pn .rl { position: absolute; left: 0; right: 0; top: 58px; border-top: 1.5px solid var(--line); }
`;
export const panelHtml = (id, at, title, right, inner) => `<div class="pn" id="${id}" style="left:${at.x}px;top:${at.y}px;width:${at.w}px;height:${at.h}px"><div class="hd"><span>${title}</span>${right ? `<span>${right}</span>` : ""}</div><div class="rl"></div>${inner}</div>`;
