// Where the dials are on their plate, and the angle of each number (from the top, clockwise).
export const PANEL = { x: -70, y: 176, w: 910, h: 600 };
export const DIALS = [{ cx: 160, cy: 396, r: 176 }, { cx: 610, cy: 396, r: 176 }];
export const angleOf = (n) => -96 + (n - 1) * 48;
