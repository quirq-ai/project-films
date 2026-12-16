// Frame 11, in the film's pixels: two shelves, and one rule for both, a day to a tick.
export const RULE = { x0: 1306, day: 12.2, y: 762, days: 41 };
export const dayX = (d) => RULE.x0 + d * RULE.day;
export const SHELF = { card: [1000, 1268], rows: [452, 668], h: 112 }; // the top edge of each board; cards stand on it
