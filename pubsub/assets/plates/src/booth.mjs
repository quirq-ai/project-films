// booth: a listener's desk, close up: hood with its sign, two posts, a counter, and the mouth of
// the pipe from the middle. Drawn on the keyed groups K and Kx (its detail).
import { line, poly, rect, rrect, arc, hatch, mono } from "./ink.mjs";
import { pipe } from "./parts.mjs";

export function booth(s, K, cx, name, { w, hood0, hood1, top, floor, pipe: px_ }) {
  const X = K + "x", x0 = cx - w / 2, x1 = cx + w / 2;
  // back wall in tone, so the things on the counter stand out from it
  const wall = rect(x0 + 18, hood1, w - 36, top - hood1);
  s.add(X, hatch(wall, 11, 90, { from: 0, to: 0.18 })); s.add(X, hatch(wall, 11, 90, { from: 0.83, to: 1 }));
  s.add(X, [line(x0 + 18, hood1 + 22, x1 - 18, hood1 + 22)]);
  for (const a of [x0, x1 - 18]) { s.solid(K, rect(a, hood1, 18, floor - hood1)); s.add(X, [line(a + 6, hood1 + 4, a + 6, floor - 4), line(a + 11, hood1 + 4, a + 11, floor - 4)]); }
  const hood = poly([[x0 - 14, hood1], [x0 + 16, hood0], [x1 - 16, hood0], [x1 + 14, hood1]], true);
  s.solid(K, hood); s.add(X, [line(x0 - 10, hood1 - 9, x1 + 10, hood1 - 9)]);
  s.solid(K, rrect(cx - 130, hood0 + 16, 260, 48, 6));
  s.put(mono(cx, hood0 + 48, name, { a: "middle", size: 24, ls: 4, weight: 600 }), K);
  // the counter
  s.solid(K, rect(x0 - 10, top, w + 20, 18)); s.add(X, line(x0 - 6, top + 12, x1 + 6, top + 12));
  s.add(K, rect(x0 + 34, top + 38, w - 68, floor - top - 58), { w: 1.8 });
  const panel = rect(x0 + 44, top + 48, w - 88, floor - top - 78);
  s.add(X, panel); s.add(X, hatch(panel, 9, -45, { from: 0.55 }));
  // the pipe from the middle and its mouth
  const px = cx - px_;
  pipe(s, [[px, floor + 2], [px, top + 18]], 30, { m: K, d: X, wm: 2 });
  s.solid(K, poly([[px - 15, top], [px - 32, top - 34], [px + 32, top - 34], [px + 15, top]], true));
  s.add(K, arc(px, top - 34, 32, 7, 0, Math.PI * 2), { w: 2 });
  s.add(X, [line(px - 17, top - 28, px - 10, top - 4), line(px - 6, top - 27, px - 3, top - 3)]);
}
