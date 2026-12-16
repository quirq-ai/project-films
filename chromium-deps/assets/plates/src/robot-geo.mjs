// Frame 06: the file's roll, cut short, under a rail; a robot on the rail; a day of 24 hours.
export const X = 120, RW = 1250, TOP = 366, BOT = 566, R = 14;        // the paper between its rollers
export const PITCH = 48, CH = 14.4, TX = X + 78, NUM = 62;              // 24 px mono
export const row = (n) => TOP + 6 + PITCH * (n + 0.5);                  // the middle of row n (0 to 3)
export const col = (n) => TX + NUM + n * CH;
export const RAIL = { x0: 120, x1: 1800, y: 226 };
export const BOT_W = 164, HOME = 1560;                                   // the robot's width, and where it parks
export const DAY = { x: 120, w: 1680, y: 806, h: 66 };
export const hour = (m) => DAY.x + (DAY.w * m) / 1440;
