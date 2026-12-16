// Where things stand in the shop plate, in screen pixels, so that scenes can send a card along it.
export const SHOP = {
  ground: 800,
  kettle: { x: 214, y: 664, s: 0.86 },
  up: { x0: 452, x1: 908, y: 290 }, // the pipe from the shop, along the ceiling
  mid: { x: 700, w: 416, y: 342 },
  tubes: [790, 908, 1026],
  depth: [824, 843, 862], // the three pipes under the floor
  risers: [1296, 1481, 1666],
  tray: 690,
  booths: [1355, 1540, 1725], bw: 158, by: 452,
};
