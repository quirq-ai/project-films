// The chain: every form the program takes, from the six lines to the bytes, standing on one line.
// Shared by the chain plate and frames 02 and 19 (plate units; mounted 1:1 at x 160).
export const CHAIN = { w: 142, pitch: 182.25, base: 420, row: 5 };
export const left = (i) => i * CHAIN.pitch;
export const mid = (i) => left(i) + CHAIN.w / 2;
export const LAST_SHEET = 7; // the bytes
export const CHIP_AT = 8;
