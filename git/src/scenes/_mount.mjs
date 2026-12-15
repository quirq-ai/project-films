// Placement shared by the scenes. PL: a 1600x1000 plate at 0.9, its y 40 at screen y 150.
// CAB: the cabinet plate beside something else, at 0.68 (its side ends at screen x 1795).
import { drawer } from "../../assets/plates/src/cabinet-geo.mjs";

export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const CAB = { s: 0.68, x: 853, y: 160, w: 1088, h: 680 };
/** Screen position of the middle of a drawer, for a cabinet mounted at m. */
export const drawerAt = (h, m = CAB) => {
  const [x, y, w, hh] = drawer(h);
  return [Math.round(m.x + (x + w / 2) * m.s), Math.round(m.y + (y + hh / 2) * m.s)];
};
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** Keyed groups take the ink; the drawers in use take the accent and cover their knob. */
export const keyedCss = (sc) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
${sc} .plate-cabinet .K { color: var(--link); }
${sc} .plate-cabinet .K rect { fill: color-mix(in oklab, var(--link) 14%, var(--bg)); }
${sc} .plate-cabinet .K text { fill: var(--link); }
`;
