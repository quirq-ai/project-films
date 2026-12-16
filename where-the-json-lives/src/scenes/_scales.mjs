// The scales of 13, standing on the desk: the stand stays, the beam turns, and each pan hangs from
// its end of the beam. On the left pan a visitor counter, on the right one the umbrella.
import { Art, circ, hatch, line, mono, path_, poly, rect, rrect, ticks } from "../../assets/plates/src/ink.mjs";
import { shut, tag } from "../../assets/plates/src/parts.mjs";

export const SC = { x: 960, y: 326, L: 236, drop: 234 };
const { x: X, y: Y, L, drop } = SC;

export const stand = () => {
  const a = new Art();
  a.add("bf", rect(856, 772, 208, 24), { w: 2.4 });
  a.add("d2", [line(862, 779, 1058, 779), ...hatch(rect(1010, 780, 50, 14), 6, -45)], { w: 1.2 });
  a.add("bf", path_("M884 772C888 752 922 744 942 742L978 742C998 744 1032 752 1036 772Z"), { w: 2.4 });
  a.add("d2", path_("M900 766C908 756 930 750 944 748M1000 752C1012 756 1020 760 1026 766"), { w: 1.2 });
  a.add("bf", path_("M952 342L948 742L972 742L968 342Z"), { w: 2.4 });
  a.add("d2", path_("M964 352L966.5 736M956 470L954 736"), { w: 1.2 });
  for (const [y, w, h] of [[470, 34, 9], [724, 44, 12], [484, 26, 5]]) a.add("bf", rrect(X - w / 2, y, w, h, 3), { w: 1.9 });
  // the dial behind the pointer
  a.add("bf", path_("M906 452C924 466 996 466 1014 452L1008 436C992 448 928 448 912 436Z"), { w: 1.9 });
  a.add("o", [-40, -27, -14, 0, 14, 27, 40].map((d) => line(X + d, 449 - (d * d) / 190 + 4, X + d, 449 - (d * d) / 190 - (d ? 2 : 6))), { w: 1.4 });
  a.add("bf", circ(X, 292, 10), { w: 2.2 });
  a.add("bf", path_("M951 302L969 302L966 318L954 318Z"), { w: 2 });
  return a.svg();
};
export const beam = (id) => {
  const a = new Art();
  a.add("bf", path_(`M957 340L960 444L963 340Z`), { w: 1.7 });
  a.add("bf", path_(`M${X - L - 8} ${Y - 5}C${X - 150} ${Y - 6} ${X - 70} ${Y - 18} ${X} ${Y - 20}C${X + 70} ${Y - 18} ${X + 150} ${Y - 6} ${X + L + 8} ${Y - 5}L${X + L + 8} ${Y + 5}C${X + 150} ${Y + 7} ${X + 70} ${Y + 16} ${X} ${Y + 18}C${X - 70} ${Y + 16} ${X - 150} ${Y + 7} ${X - L - 8} ${Y + 5}Z`), { w: 2.4 });
  for (const f of [-1, 1]) {
    a.add("bg o", path_(`M${X + f * 34} ${Y - 8}C${X + f * 80} ${Y - 11} ${X + f * 120} ${Y - 5} ${X + f * 150} ${Y}C${X + f * 120} ${Y + 5} ${X + f * 80} ${Y + 10} ${X + f * 34} ${Y + 7}Z`), { w: 1.5 });
    a.add("bf", circ(X + f * L, Y, 8), { w: 2 });
    a.add("dk", circ(X + f * L, Y, 2.6));
  }
  a.add("bf", circ(X, Y, 17), { w: 2.4 });
  a.add("d2", circ(X, Y, 11), { w: 1.2 });
  a.add("dk", circ(X, Y, 4.5));
  return `<g id="${id}">${a.svg()}</g>`;
};
/** A pan and its chains, hanging at (x, y) = its end of the beam. inner: what lies on it; front: what hangs over its edge. */
export const pan = (id, x, inner, front = "") => {
  const a = new Art(), b = new Art(), y0 = Y + 8, y1 = Y + drop;
  a.add("d2", [line(x, y0 + 12, x - 6, y1)], { w: 1.3 });
  b.add("o", [line(x, y0 + 12, x - 116, y1), line(x, y0 + 12, x + 116, y1)], { w: 1.7 });
  b.add("bf", circ(x, y0 + 6, 6), { w: 1.8 });
  b.add("bf", path_(`M${x - 112} ${y1 + 6}C${x - 84} ${y1 + 44} ${x + 84} ${y1 + 44} ${x + 112} ${y1 + 6}Z`), { w: 2.4 });
  b.add("d2", path_(`M${x - 84} ${y1 + 16}C${x - 60} ${y1 + 31} ${x + 10} ${y1 + 36} ${x + 48} ${y1 + 29}M${x + 62} ${y1 + 12}L${x + 78} ${y1 + 22}M${x + 48} ${y1 + 12}L${x + 66} ${y1 + 26}M${x + 34} ${y1 + 12}L${x + 52} ${y1 + 30}`), { w: 1.2 });
  b.add("bf", rrect(x - 122, y1 - 1, 244, 8, 4), { w: 2.2 });
  return `<g id="${id}">${a.svg()}${inner}${b.svg()}${front}</g>`;
};
/** A door counter: four wheels behind a window, a button on top. Its bottom stands on the left pan. */
export const tally = (id, n) => {
  const a = new Art(), x = X - L, y = Y + drop - 1;
  a.add("bf", rrect(x - 12, y - 130, 40, 24, 6), { w: 2 });
  a.add("bf", [rrect(x + 64, y - 66, 20, 26, 5)], { w: 2 });
  a.add("bf", rrect(x - 68, y - 112, 136, 112, 20), { w: 2.4 });
  a.add("d2", [rrect(x - 61, y - 105, 122, 98, 15), line(x - 40, y - 18, x + 40, y - 18), line(x - 30, y - 12, x + 30, y - 12)], { w: 1.2 });
  a.add("sf", rect(x - 52, y - 88, 104, 50), { w: 2 });
  a.add("o", [-26, 0, 26].map((d) => line(x + d, y - 88, x + d, y - 38)), { w: 1.3 });
  return `<g id="${id}">${a.svg()}${[...String(n)].map((c, i) => mono(x - 39 + i * 26, y - 51, c, { a: "middle", size: 34, weight: 600 }).replace("<text", `<text id="${id}-d${i}"`)).join("")}</g>`;
};
/** The umbrella, lying across the right pan, and the tag that hangs from its handle. */
const UX = X + L + 158, UY = Y + drop - 23;
export const weight = (id) => {
  const u = new Art();
  shut(u, UX, UY, 0.64, { m: "a", d: "a", f: "kf", rot: Math.PI / 2, w: 2.2, dw: 1.1 });
  return `<g id="${id}">${u.svg()}</g>`;
};
export const weightTag = (id) => `<g id="${id}">${tag(UX - 22, UY + 16, "1042", { s: 0.86, dx: 14, dy: 24 })}</g>`;
