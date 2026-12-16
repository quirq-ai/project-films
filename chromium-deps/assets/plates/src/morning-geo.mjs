// Frame 13: the morning of 3 December to scale, 40 pixels a minute, from 09:12 to 09:52.
export const PER = 40, X0 = 143, Y = 640;
const at = (m, s) => +(X0 + (m - 12 + s / 60) * PER).toFixed(1);
export const T = { line: at(14, 26), begin: at(18, 42), built: at(23, 15), done: at(48, 5), end: at(52, 0) };
export const BAR = { y: 574, h: 50 };                               // the build, and what came after it
export const SPAN = 536;                                            // the 34 minutes
export const STRIP = { x: 120, y: 214, w: 806, h: 62 };             // the line of the file
export const WIN13 = { x: 1388, y: 202, s: 0.62 };                  // the browser
