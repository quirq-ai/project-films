// Where things stand on the trip plates (plate units), shared by the plates and the scenes.

/** The ground between the two machines: a slice of the round earth. */
export const ground = (x, { top, cx, R }) => top + R - Math.sqrt(R * R - (x - cx) * (x - cx));

/** The poles that carry the wire. They stand upright on the round ground, so they lean. [x, foot y, height, lean] */
export const polesBetween = (x0, x1, n, high, g) =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / n;
    return [x, ground(x, g), high, Math.asin((x - g.cx) / g.R)];
  });
/** Where the wire lies on a pole. */
const top = ([x, y, h, a], d = 10) => [x + Math.sin(a) * (h - d), y - Math.cos(a) * (h - d)];

/** Points along a wire that hangs from each post to the next. posts: [[x, y], ...] */
export const wirePoints = (posts, sag = 16, n = 8) => {
  const out = [posts[0]];
  for (let i = 0; i < posts.length - 1; i++) {
    const [x0, y0] = posts[i], [x1, y1] = posts[i + 1];
    for (let j = 1; j <= n; j++) {
      const t = j / n;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]);
    }
  }
  return out;
};

// ---------------------------------------------------------------- the trip (frame 02)
export const LAPTOP = { x: 6, y: 104, w: 452, h: 300 }; // the lid; its screen is 12 in from each edge
export const SCREEN = { x: LAPTOP.x + 13, y: LAPTOP.y + 14, w: LAPTOP.w - 26, h: LAPTOP.h - 28 };
export const RACK = { x: 1296, y: 124, w: 250, h: 396 };
export const BAY = { x: RACK.x + 20, y: RACK.y + 94, w: RACK.w - 40, h: 206 };
const G = { cx: 905, top: 486, R: 1130 };
const POLES = polesBetween(570, 1240, 7, 104, G);
const posts = [[LAPTOP.x + LAPTOP.w, 236], ...POLES.map((p) => top(p)), [RACK.x, 236]];
export const TRIP = { poles: POLES, posts, wire: wirePoints(posts, 13), g: G };

// ---------------------------------------------------------------- the short trip (frame 11)
export const RACK2 = { x: 1380, y: 124, w: 216, h: 396 };
export const BAY2 = { x: RACK2.x + 17, y: RACK2.y + 84, w: RACK2.w - 34, h: 222 };
const G2 = { cx: 1120, top: 482, R: 620 };
const POLES2 = polesBetween(905, 1335, 4, 104, G2);
const posts2 = [[862, 262], ...POLES2.map((p) => top(p)), [RACK2.x, 240]];
export const TRIP2 = { poles: POLES2, posts: posts2, wire: wirePoints(posts2, 13, 5), g: G2 };

// ---------------------------------------------------------------- the server on its own (frame 09)
export const RACK3 = { x: 846, y: 136, w: 238, h: 416 };
export const BAY3 = { x: RACK3.x + 18, y: RACK3.y + 92, w: RACK3.w - 36, h: 232 };
