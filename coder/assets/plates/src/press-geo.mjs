// Where things are in the press plate. Units are pixels from the window's top left corner when the
// whole street is in the picture.
export const GY = 560; // the ground
export const CON = { x: 50, w: 320, top: 410, cx: 210 }; // the console with the button
export const HX = 500, HS = 0.74; // the house
export const BX = 1290, BS = 1.2; // your workspace
export const WY = 518; // the wires
export const CLK = { x: HX + 300 * HS, y: GY - 164 * HS, r: 34 * HS };
export const HALL = [HX + 350 * HS, HX + 887 * HS]; // the workers' hall, left and right
