// Where everything is in the office, seen whole (screen pixels): 20 cabinets of 1,000 drawers on two
// floors, each 20 across and 50 down, so every one of the 20,000 is drawn and has its own place.
// Tag n is in cabinet (n - 1) / 1000, then left to right, row by row.
export const W = { x: 110, w: 1280, nx: 20, ny: 50, cw: 6, ch: 4, pitch: 128, levels: [206, 436], iw: 120, ih: 200, top: 190, base: 652, floor: 668 };
/** The inside of cabinet k: [x, y, w, h]. */
export const cab = (k) => [W.x + 4 + (k % 10) * W.pitch, W.levels[Math.floor(k / 10)], W.iw, W.ih];
/** The middle of the drawer of a tag. */
export const cell = (tag) => {
  const i = (tag - 1) % 1000, [x, y] = cab(Math.floor((tag - 1) / 1000));
  return [x + ((i % W.nx) + 0.5) * W.cw, y + (Math.floor(i / W.nx) + 0.5) * W.ch];
};
/** The eight blue umbrellas (lab/out.txt, step 5), and where each one's pin stands: [dx, dy] from its drawer. */
export const BLUE = [
  [349, 4, 60], [1042, -22, 54], [1158, 26, 46], [9304, -56, 10], [9444, -22, 66], [16064, -40, 34], [16570, -38, 22], [17031, 34, 40],
];
// The counter in front of the wall, from chapter I's second frame on.
export const C = { x: 100, w: 1720, top: 690, face: 708, base: 884, name: [126, 722, 350, 146], board: [500, 722, 1294, 146] };
