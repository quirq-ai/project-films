// Where things are in the street plate. Units are screen pixels at the last camera position, where
// the whole street and the row under it are in the picture (the sheet is not offset).
export const G = 500; // the ground
export const BX = 150; // your workspace's left corner, scale 1
export const CLK = { x: 905, y: 286, r: 62 }; // the street clock's face
export const WIRE = { y: 452, x0: 466, x1: 1190 };
export const OFFICE = { x: 1190, w: 372, top: 238, win: [1226, 316, 176, 106], door: [1448, 338, 74, 162] };
export const WALK = [1556, 1742]; // from the door to where you are when the voice asks
export const ROWY = { top: 578, h: 202, x: 400, a: 506, b: 662, end: 1446 }; // build | transition | deadline
export const RUL = { x: 400, y: 838, hour: 130, from: 9, to: 19 }; // the day under it
