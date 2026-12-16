// Where things are on "the line": the wire that carries a command from the asking (left) to the
// doing (right), the gantry in the middle, and the two stacks of work under the two ends.
// Plate units; the scenes mount the plate at 1:1, so screen = plate + M.
export const M = { x: 160, y: 40 };
export const CX = 800; // the gantry's middle, screen x 960, the same in every frame from 04 to 18
export const WIRE = 352; // the wire
export const G = 792; // the ground
export const ENDS = [-28, 1628]; // the two end posts
export const LEGS = [682, 918]; // the gantry's two legs
export const LINTEL = [174, 188]; // top beam, under the bell
export const DECK = [316, 330]; // the platform the mod stands on
export const BAY = [694, 188, 212, 128]; // the empty place between them: x, y, w, h
export const BOX = [700, 196, 200, 120]; // the mod
export const AXLE = [800, 292]; // where the arm turns, on the mod's face
export const ARM = 222; // its length, axle to tip
export const LATCH = 516; // where the tip rests
export const SLIP = { w: 372, h: 112, top: 384 }; // the paper that hangs from the wire
export const REST = 780; // the slip's right edge when the arm stops it
export const FROM = 196, TO = 1410; // the slip's middle at the asking end and at the doing end
// the stacks: front-left corners of the bottom blocks, block size and depth
export const L = -38, R = 1338, BW = 288, BH = 62, DX = 12, DY = 9;
// eight lanes for frames 10 and 11: middles, and where a paper waits or has passed
export const LANE = { y0: 376, step: 54, h: 44, w: 600, stop: 770, pass: 830 };
