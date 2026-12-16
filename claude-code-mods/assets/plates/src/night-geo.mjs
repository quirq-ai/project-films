// Where things are on "night" (frames 14 and 15): two houses behind the two stacks of work, each
// with one window. The wire runs from one window to the other, through the same gantry as by day.
// Plate units; mounted at 1:1, so screen = plate + M (160, 40), like "line".
export const HOUSE = [[-34, 270], [1330, 1634]]; // the two walls: left and right edges
export const EAVES = 250, RIDGE = 190, GY = 792;
export const WIN = { w: 196, y: 284, h: 160 }; // the window, centred in the wall
export const MID = HOUSE.map(([a, b]) => (a + b) / 2); // the middles of the windows
export const WHEEL = [302, 1298]; // where the wire ends, on a bracket beside each window
export const WIRE = 352;
