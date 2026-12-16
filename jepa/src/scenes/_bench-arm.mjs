// The room of frames 16 and 18, seen wider: the same window, table and cup, and a robot arm standing
// on the table to the left of them. The photo is 46 units wide, from x = -14 to 32, and 32 high.

import { armPosed } from "../../assets/plates/src/arm-geo.mjs";
import { cupSvg, tableSvg, windowSvg } from "../../assets/plates/src/room-geo.mjs";

export const WIDE = { left: -14, w: 46, h: 32, foot: -7.6, table: 25.75 };

/** A wide print. x, y: the picture's corner; u: pixels a unit; k: the arm's scale; wrist in units. */
export function wide({ id, x, y, u, k, cup, wrist, grip = 62, lod = 2, sw = 2.1, ghost = "", inner = "", cls = "" }) {
  const W = WIDE.w * u, H = WIDE.h * u, b = Math.max(6, Math.round(u * 0.75)), t = (a) => Math.round(a * 10) / 10;
  return `<div class="pr ${cls}" id="${id}" style="left:${t(x - b)}px;top:${t(y - b)}px;width:${t(W + 2 * b)}px;height:${t(H + 2 * b)}px" data-layout-allow-overlap><div class="pic" style="left:${b}px;top:${b}px;width:${t(W)}px;height:${t(H)}px"><svg class="en" style="--sw:${sw}px" width="${t(W)}" height="${t(H)}" viewBox="${t(WIDE.left * u)} 0 ${t(W)} ${t(H)}">
${windowSvg({ u, id: id + "w", lod })}${tableSvg({ u, x: WIDE.left, w: WIDE.w, lod })}
<g style="--sw:${t(sw / k)}px">${armPosed({ id: id + "-a", fx: WIDE.foot * u, fy: WIDE.table * u, wx: wrist[0] * u, wy: wrist[1] * u, k, grip })}</g>${ghost}<g id="${id}-cup" transform="translate(${t(cup * u)} 0)">${cupSvg({ u, lod })}</g>${inner}</svg></div></div>`;
}
