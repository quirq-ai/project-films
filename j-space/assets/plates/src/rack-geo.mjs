// One floor, enlarged: twelve of its dials, two rows of six, between two slabs. Screen
// coordinates at the size of frame 02; frames 04 and 05 mount it smaller.
export const RACK = { x: 600, y: 284, w: 1200, h: 486 };
export const DIAL = 58;
export const cell = (i) => ({ x: RACK.x + 125 + (i % 6) * 190, y: RACK.y + 92 + Math.floor(i / 6) * 224 });
