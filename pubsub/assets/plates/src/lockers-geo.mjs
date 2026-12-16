// Frame 18, in screen pixels: seven lockers, one for each day.
export const K7 = { x: 130, y: 300, w: 148, n: 7, h: 330, win: [22, 74, 104, 128], out: 1166, floor: 720 };
/** The middle of the window of day i (0 to 6). */
export const day = (i) => [K7.x + i * K7.w + K7.w / 2, K7.y + K7.win[1] + K7.win[3] / 2];
