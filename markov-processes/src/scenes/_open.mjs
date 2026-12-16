// The picture the film opens and closes on: the tiger page open, a ribbon running back through
// the pages read before it, and an empty page to the right for what comes next. Frames 01 and 02
// share it, and frame 16 comes back to it.
import { NAME, drawable, head, page, pointer, ribbon } from "./_kit.mjs";

export const TIGER = { x: 1040, y: 440, w: 372, h: 452 };
export const NEXT = { x: 1480, y: 440, w: 290, h: 352 };
export const PAST = [[684, 520, 126, 158], [456, 376, 114, 142], [236, 500, 102, 126]];
export const RIBBON = "M864,440C780,440 770,520 684,520S540,376 456,376S320,500 236,500S136,452 128,372";
/** How far along the ribbon (of 100) each earlier page sits: the mask offsets that light it. */
export const STOPS = [101, 62, 28, 0];

export const openCss = (root, s = `:where(${root})`) => `
${s} .cam { position: absolute; inset: 0; transform-origin: 0 0; }
${s} .big .pt { left: 30px; right: auto; text-align: left; }
${s} .big .ru { position: absolute; left: 30px; right: 30px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
${s} .big .fw { position: absolute; left: 31px; font: italic var(--serif-w) 24px/1 var(--serif); color: var(--muted); white-space: nowrap; }
${s} .q { position: absolute; left: 0; right: 0; text-align: center; font: var(--display-w) 80px/1 var(--display); color: var(--muted); }
${s} .ttl { position: absolute; left: 0; right: 0; top: 738px; text-align: center; font: var(--display-w) 108px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
`;

export function tigerPage(p, { draw = false } = {}) {
  const { x, y, w, h } = TIGER, H = head({ id: `${p}-cat`, k: "tiger", x: w / 2 - 2, y: 276, size: 286, lod: 2, sw: 2.5 });
  return `<div class="pg tiger big" id="${p}-tiger" style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-width:2.6px" data-layout-allow-overlap><b class="pt" id="${p}-name" style="top:20px;font-size:76px">${NAME.tiger}</b><i class="ru" id="${p}-ru" style="top:104px"></i><span class="fw" id="${p}-fw" style="top:113px">from Wikipedia</span>${draw ? drawable(H) : H}<i class="pl" style="left:30px;width:${w - 66}px;bottom:30px"></i><i class="pl" style="left:30px;width:${Math.round(w * 0.5)}px;bottom:18px"></i></div>`;
}
export const pastPages = (p) => PAST.map(([x, y, w, h], i) => page({ id: `${p}-past-${i}`, x, y, w, h, cls: "solid", inner: `<span class="q" style="top:${Math.round(h * 0.2)}px;font-size:${Math.round(h * 0.52)}px" data-layout-allow-overlap>?</span><i class="pl" style="left:12px;right:12px;bottom:18px"></i><i class="pl" style="left:12px;right:${Math.round(w * 0.42)}px;bottom:10px"></i>` })).join("");
export const nextPage = (p, lion = true) => {
  const { x, y, w, h } = NEXT;
  return `<div class="pg blank lion" id="${p}-next" style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px" data-layout-allow-overlap><span class="q" id="${p}-nq" style="top:78px;font-size:190px" data-layout-allow-overlap>?</span>${lion ? `<div id="${p}-lion" data-layout-allow-overlap><b class="pt" style="top:22px;font-size:54px" data-layout-allow-overlap>${NAME.lion}</b>${head({ k: "lion", x: w / 2 - 2, y: 210, size: 236, lod: 2, sw: 2.2 })}</div>` : ""}</div>`;
};
export const arrowSvg = (id) => `<path id="${id}" class="dr" pathLength="100" d="M1240,440H1314M1302,430L1315,440L1302,450" stroke="var(--ink)" stroke-width="3"/>`;
export { pointer, ribbon };
