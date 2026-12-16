// Where things are in the house. One plate unit is one pixel of the film and the plate's corner
// is the frame's corner, so the house stands in the same place in every scene, and a scene can
// put a card on a drawer by its numbers here.
export const GROUND = 838;
export const WALL = { l: 168, li: 190, ri: 872, r: 894 };
export const FLOOR = 824, CEIL = 620, UP = 602, EAVES = 420, ATTIC = 406;
export const APEX = [531, 214], LEFT = [136, 420], RIGHT = [926, 420];
/** Height of the roof's outer line at x. */
export const roofY = (x) => (x < APEX[0] ? EAVES - ((x - LEFT[0]) * (EAVES - APEX[1])) / (APEX[0] - LEFT[0]) : APEX[1] + ((x - APEX[0]) * (EAVES - APEX[1])) / (RIGHT[0] - APEX[0]));

// The cabinet: 45 drawers. Forty are in use on the seventh night, the 41st is for the change.
export const CAB = { x: 436, y: 650, w: 32, h: 31, cols: 9, rows: 5 };
export const drawer = (i) => [CAB.x + (i % CAB.cols) * CAB.w, CAB.y + Math.floor(i / CAB.cols) * CAB.h, CAB.w, CAB.h];
export const drawerMid = (i) => { const [x, y, w, h] = drawer(i); return [x + w / 2, y + h / 2]; };

export const DOOR = { x: 202, y: 678, w: 80, h: 146 };
export const SLOT = [242, 752]; // the middle of the letter slot
export const TRAY = [242, 780]; // the middle of a card lying in the tray
export const KEY = [752, 650]; // the hook
export const DESK = { x: 768, y: 770, w: 98 };
export const WIN = { top: 664, sill: 752 }; // the opening in the right wall
export const OUT = [884, 728]; // the middle of a slip passing through it
export const TABLE = { x: 500, y: 548, w: 190 };
export const LAMP = [595, 470]; // under the shade
export const BOX = [604, 372]; // the middle of the box in the attic
export const PRESS = [318, 792]; // the machine that makes the numbers, under the stairs
