// The counter's two parcels and its closed record, small: the same drawing functions at another
// scale, with simple things inside, for frames 13 and 14.
import { view, hatch, ell, arc } from "../../assets/plates/src/engrave.mjs";
import { P1, P2, BOOK } from "../../assets/plates/src/shop-geo.mjs";
import { shut, open } from "../../assets/plates/src/parcel.mjs";

const box = (sh, x, y, w, h, r, sw) => { const p = [...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5, 1), ...arc(x + w - r, y + r, r, Math.PI * 1.5, Math.PI * 2, 1), ...arc(x + w - r, y + h - r, r, 0, Math.PI / 2, 1), ...arc(x + r, y + h - r, r, Math.PI / 2, Math.PI, 1)]; sh.face(p); sh.stroke("a", p, true, sw); };
/** Both parcels with (ox, oy) as the counter's corner. `second`: was the second one opened? */
export const pair = (sh, ox, oy, s, first, second) => {
  const p = view(ox, oy, s), at = (X) => p(X, 60, 0);
  const b1 = { ...P1 }, b2 = { ...P2 };
  if (first) open(sh, "a", p, b1, s, (t) => {
    const [x, y] = at(b1.X);
    box(t, x + 18 * s, y - 130 * s, 44 * s, 130 * s, 8 * s, 1.3);
    box(t, x + 82 * s, y - 66 * s, 170 * s, 66 * s, 6 * s, 1.6); t.add("a", [0.35, 0.65].map((q) => [[x + 96 * s, y - 66 * s * q], [x + 238 * s, y - 66 * s * q]]), 1.1);
    box(t, x + 270 * s, y - 62 * s, 80 * s, 62 * s, 8 * s, 1.3); t.stroke("a", ell(x + 312 * s, y - 31 * s, 18 * s, 18 * s, 0, Math.PI * 2, 1.4), false, 1.1);
    box(t, x + 366 * s, y - 120 * s, 70 * s, 120 * s, 26 * s, 1.3);
  }); else shut(sh, "a", p, b1, s * 1.5);
  if (second) open(sh, "a", p, b2, s, (t) => {
    const [x, y] = at(b2.X + 210), e = ell(x, y - 56 * s, 36 * s, 56 * s, 0, Math.PI * 2, 1.4);
    t.face(e); t.stroke("a", e, false, 1.7); t.stroke("a", [[x, y - 112 * s], [x, y - 64 * s]], false, 1.2); t.stroke("a", [[x - 34 * s, y - 62 * s], [x + 34 * s, y - 62 * s]], false, 1.2);
  }); else shut(sh, "a", p, b2, s * 1.5);
};
/** The closed record, alone. (x, y) is its near left corner. */
export const book = (sh, x, y, s) => {
  const p = view(x, y, s), { W, D, H } = BOOK, t = 6;
  const A = p(0, 0, 0), B = p(W, 0, 0), C = p(W, 0, H), E = p(0, 0, H), F = p(0, D, H), G = p(W, D, H), I = p(W, D, 0);
  sh.face([A, B, I, G, F, E]);
  sh.stroke("a", [E, C, G, F], true, 2.2);
  for (const z of [0, t, H - t]) sh.stroke("a", [p(0, 0, z), p(W, 0, z), p(W, D, z)], false, z === 0 ? 2.2 : 1.4);
  sh.stroke("a", [E, A], false, 2.2); sh.stroke("a", [C, p(W, 0, H - t)], false, 2.2); sh.stroke("a", [G, p(W, D, H - t)], false, 2.2);
  sh.add("a", Array.from({ length: 4 }, (_, i) => [p(14, 0, t + 6 + i * 7), p(W - 4, 0, t + 6 + i * 7), p(W - 4, D - 3, t + 6 + i * 7)]), 0.9);
  sh.stroke("a", [p(16, 0, 0), p(16, 0, H), p(16, D, H)], false, 1.2);
  sh.stroke("a", [p(78, 26, H), p(W - 56, 26, H), p(W - 56, D - 26, H), p(78, D - 26, H)], true, 1.3);
};
