// The village of frame 20, in screen pixels: [x, ground y, scale]. The middle stands at MID. Who is
// whose neighbour is worked out from the distances, and the news starts at house FIRST.
export const MID = { x: 960, y: 622, w: 190, h: 220 };
export const HOUSES = [
  [250, 372, 0.6], [452, 350, 0.56], [664, 368, 0.6], [1180, 362, 0.6], [1400, 348, 0.56], [1640, 370, 0.6],
  [178, 494, 0.78], [404, 486, 0.76], [640, 500, 0.78], [1262, 494, 0.78], [1500, 482, 0.76], [1728, 496, 0.78],
  [300, 644, 0.98], [574, 660, 1], [1330, 654, 1], [1612, 640, 0.98],
  [196, 832, 1.24], [476, 838, 1.26], [770, 838, 1.26], [1092, 838, 1.26], [1400, 838, 1.26], [1690, 832, 1.24],
];
export const FIRST = 12;
const D = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) * 1.7);
export const LINKS = (() => {
  const set = new Map();
  HOUSES.forEach((h, i) => {
    HOUSES.map((g, j) => [D(h, g), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => set.set([Math.min(i, j), Math.max(i, j)].join("-"), [Math.min(i, j), Math.max(i, j)]));
  });
  // the two sides of the village meet at the front and at the back
  for (const l of [[2, 3], [18, 19], [8, 13], [13, 18]]) set.set(l.join("-"), l);
  return [...set.values()];
})();
/** How many tellings it takes to reach each house. */
export const HOPS = (() => {
  const hop = HOUSES.map(() => -1);
  hop[FIRST] = 0;
  let q = [FIRST];
  while (q.length) {
    const next = [];
    for (const i of q) for (const [a, b] of LINKS) { const o = a === i ? b : b === i ? a : -1; if (o >= 0 && hop[o] < 0) { hop[o] = hop[i] + 1; next.push(o); } }
    q = next;
  }
  return hop;
})();
