// Two places, first and second: the big rack of frames 14 to 16, and ten small ones side by
// side for the project's own test in frame 15. In the film's pixels.
export const CARD = { w: 388, h: 122 }; // the two cards of 14 to 16
export const RACK = { x0: 1000, x1: 1806, card: 1120, top: 300, rows: [332, 494], board: [454, 616] };
export const WAIT = { old: [1000, 690], new: [1418, 690] }; // where the two cards stand before they are placed
export const TEN = { x0: 152, w: 162, top: 262, cw: 118, ch: 62, rows: [314, 408], board: [386, 480] };
export const bay = (i) => TEN.x0 + i * TEN.w;
