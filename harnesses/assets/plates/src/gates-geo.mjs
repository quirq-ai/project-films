// The ten gates of frame 11, in screen pixels: five across, two down, alphabetical. In each cell
// the model's slip comes from the right, the ring stands in the middle, and your file is on the
// left. Frame 02 uses the same grid.
export const GRID = { x: 120, pitch: 342, w: 312, rows: [206, 488] };
export const cell = (i) => [GRID.x + GRID.pitch * (i % 5), GRID.rows[Math.floor(i / 5)]];
export const GATE = {
  file: [2, 26, 78, 106], line: [16, 78, 50, 15], // x, y, w, h in the cell
  wall: 158, wallW: 42, top: 2, open: [42, 116], bot: 154, // the ring's middle, its width, its opening
  slip: [214, 53, 88, 52], through: -162, // the slip, and how far it moves when it is let through
  pivot: [158, 126], bar: 92, swing: 100,
};
