// The five things of the job, each drawn standing on (x, y): x is its middle, y its foot. They are
// line drawings with a face, so whatever stands behind them is left out. `k` scales them.
import { ell, arc, bez, circ, hatch } from "./engrave.mjs";

const rr = (x, y, w, h, r) => [...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5, 3), ...arc(x + w - r, y + r, r, Math.PI * 1.5, Math.PI * 2, 3), ...arc(x + w - r, y + h - r, r, 0, Math.PI / 2, 3), ...arc(x + r, y + h - r, r, Math.PI / 2, Math.PI, 3)];
const at = (x, y, k) => (pts) => pts.map(([a, b]) => [x + a * k, y + b * k]);

export function bottle(sh, key, x, y, k = 1) {
  const t = at(x, y, k);
  const body = [[-21, 0], [-23, -8], [-23, -92], ...bez([-23, -92], [-23, -112], [-11, -108], [-11, -124]), [11, -124], ...bez([11, -124], [11, -108], [23, -112], [23, -92]), [23, -8], [21, 0]];
  sh.face(t(body)); sh.stroke(key, t(body), true);
  const cap = rr(-13, -144, 26, 18, 4);
  sh.face(t(cap)); sh.stroke(key, t(cap), true);
  sh.add(key, [t([[-13, -133], [13, -133]]), ...[-7, -1, 5].map((a) => t([[a, -142], [a, -135]]))], 1.2);
  sh.add(key, [t([[-23, -78], [23, -78]]), t([[-23, -34], [23, -34]]), t([[-17, -90], [-17, -100]]), t([[16, -86], [16, -12]]), t([[19, -86], [19, -12]])], 1.2);
  sh.add(key, [t(bez([-12, -50], [-6, -58], [2, -42], [9, -52])), t(bez([-12, -58], [-6, -66], [2, -50], [9, -60]))], 1.2);
}
export function keyboard(sh, key, x, y, k = 1) {
  const t = at(x, y, k), w = 170, h = 66;
  sh.face(t(rr(-w / 2, -h, w, h, 7))); sh.stroke(key, t(rr(-w / 2, -h, w, h, 7)), true);
  const rows = [13, 13, 12, 11], u = 11.4, g = 1.3, keys = [];
  const x0 = -w / 2 + 8, y0 = -h + 8;
  rows.forEach((n, r) => {
    const extra = (13 - n) * (u + 0.1), first = r === 0 ? 0 : extra * 0.55, last = r === 0 ? 0 : extra * 0.45;
    let a = x0;
    for (let i = 0; i < n; i++) { const q = u + (i === 0 ? first : 0) + (i === n - 1 ? last : 0); keys.push(t([[a + g, y0 + r * u + g], [a + q - g, y0 + r * u + g], [a + q - g, y0 + (r + 1) * u - g], [a + g, y0 + (r + 1) * u - g], [a + g, y0 + r * u + g]])); a += q + 0.1; }
  });
  for (const [a, b] of [[0, 2], [2.2, 3.2], [3.4, 9.4], [9.6, 10.6], [10.8, 13]]) keys.push(t([[x0 + a * u + g, y0 + 4 * u + g], [x0 + b * u - g, y0 + 4 * u + g], [x0 + b * u - g, y0 + 4 * u + 5], [x0 + a * u + g, y0 + 4 * u + 5], [x0 + a * u + g, y0 + 4 * u + g]]));
  sh.add(key, keys, 1.1);
}
export function camera(sh, key, x, y, k = 1) {
  const t = at(x, y, k);
  const b = rr(-41, -64, 82, 62, 10);
  sh.face(t(rr(-30, -71, 22, 10, 3))); sh.stroke(key, t(rr(-30, -71, 22, 10, 3)), true, 1.8);
  sh.face(t(b)); sh.stroke(key, t(b), true);
  sh.stroke(key, t(circ(13, -33, 22)), false);
  sh.stroke(key, t(circ(13, -33, 16)), false, 1.4);
  sh.stroke(key, t(circ(13, -33, 8)), false, 1.8);
  sh.add(key, [t(arc(13, -33, 12, Math.PI * 1.05, Math.PI * 1.45))], 1.4);
  sh.add(key, hatch(t(circ(13, -33, 8)), 3 * k, -45), 1);
  sh.stroke(key, t(rr(-34, -55, 18, 14, 2)), true, 1.4);
  sh.add(key, [t([[-34, -32], [-20, -32]]), t([[-34, -26], [-20, -26]]), t([[-34, -20], [-24, -20]])], 1.2);
  sh.add(key, [t([[-31, 0], [-31, -2]]), t([[31, 0], [31, -2]])], 2);
}
export function backpack(sh, key, x, y, k = 1) {
  const t = at(x, y, k);
  const b = [[-40, 0], [-46, -8], ...bez([-46, -8], [-48, -60], [-46, -126], [0, -128]), ...bez([0, -128], [46, -126], [48, -60], [46, -8]), [40, 0]];
  sh.stroke(key, t(bez([-12, -127], [-12, -146], [12, -146], [12, -127])), false, 3);
  sh.face(t(b)); sh.stroke(key, t(b), true);
  const pk = [[-32, -10], ...bez([-32, -10], [-33, -40], [-30, -60], [-24, -61]), [24, -61], ...bez([24, -61], [30, -60], [33, -40], [32, -10])];
  sh.stroke(key, t(pk), true, 1.8);
  sh.add(key, [t([[-30, -50], [30, -50]]), t([[18, -50], [18, -42]]), t([[21, -50], [21, -42]])], 1.4);
  sh.add(key, [t(bez([-38, -76], [-20, -84], [20, -84], [38, -76])), t(bez([-38, -79], [-20, -87], [20, -87], [38, -79]))], 1.1);
  sh.add(key, [t(bez([-41, -20], [-43, -60], [-40, -100], [-24, -116])), t([[0, -128], [0, -84]])], 1.1);
  sh.add(key, hatch(t([[34, -12], [42, -12], [43, -60], [40, -90], [34, -70]]), 5 * k, -30), 1);
}
export function mouse(sh, key, x, y, k = 1) {
  const t = at(x, y, k);
  sh.stroke(key, t(bez([0, -112], [2, -134], [-30, -130], [-34, -148], 20)), false, 2.6);
  const b = [...bez([0, 0], [-30, 0], [-37, -24], [-35, -54]), ...bez([-35, -54], [-34, -92], [-24, -112], [0, -112]), ...bez([0, -112], [24, -112], [34, -92], [35, -54]), ...bez([35, -54], [37, -24], [30, 0], [0, 0])];
  sh.face(t(b)); sh.stroke(key, t(b), true);
  sh.add(key, [t([[0, -112], [0, -58]]), t(bez([-35, -56], [-18, -66], [18, -66], [35, -56]))], 1.8);
  const wh = rr(-6, -98, 12, 26, 6);
  sh.face(t(wh)); sh.stroke(key, t(wh), true, 1.8);
  sh.add(key, [-92, -87, -82, -77].map((v) => t([[-4, v], [4, v]])), 1.2);
  sh.add(key, [t(bez([-34, -48], [-28, -44], [-27, -30], [-31, -24])), t(bez([10, -18], [18, -20], [25, -30], [26, -42]))], 1.4);
  sh.add(key, hatch(t(ell(0, -20, 10, 8)), 4 * k, -45), 1);
}
