// The booth seen from its open front (plate units): one point perspective.
export const FR = { x0: 250, x1: 1350, y0: 96, y1: 792 }; // the opening
export const BK = { x0: 478, x1: 1122, y0: 190, y1: 648 }; // the back wall
export const CX = 800, BASE = 698, FIG_H = 386; // the figure
export const GATE = 648; // the height of the gate's arms
/** A point on a side wall: u runs from the front (0) to the back (1), v from the top to the floor. */
export const side = (s, u, v) => {
  // perspective along the depth: equal steps look shorter toward the back
  const k = (u * 1.0) / (1 + 0.9 * (1 - u)) ; // 0 at the front, 1 at the back
  const fx = s < 0 ? FR.x0 : FR.x1, bx = s < 0 ? BK.x0 : BK.x1;
  const x = fx + (bx - fx) * k, t = FR.y0 + (BK.y0 - FR.y0) * k, b = FR.y1 + (BK.y1 - FR.y1) * k;
  return [x, t + (b - t) * v];
};
/** The six windows: three on each wall, from the top down. */
export const WIN = { pid: [-1, 0], net: [-1, 1], uts: [-1, 2], mnt: [1, 0], ipc: [1, 1], cgroup: [1, 2] };
export const VV = [[0.1, 0.345], [0.395, 0.64], [0.69, 0.935]];
export const UU = [0.2, 0.84];
/** The outer edge of a window, where its label's line starts. */
export const winEdge = (k) => { const [s, i] = WIN[k], [a, b] = VV[i]; return side(s, UU[0], (a + b) / 2); };
