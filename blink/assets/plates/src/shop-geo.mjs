// The workshop: one long building, cut open, drawn once and used from frame 03 to frame 18.
// World units: 1 unit is 1 px when the camera stands in a room. y 0 is the ceiling, y 640 the
// floor. Every room is 1,160 wide and has the same case in the same place, so the card that was
// clicked sits in one spot and only its state changes: text, look, box, list, dots.

export const H = 640;
export const ROOM = 1160;
/** Left edge of each room. pre: the narrow door between layout and paint. Between the case in paint
 *  and the thick wall is a shelf, where the list is sorted into layers. wall: where Blink ends. */
export const X = { page: 0, style: 1160, layout: 2320, pre: 3480, paint: 3580, wall: 4840, far: 4960, end: 6120 };
/** The case, local to its room: outer frame, the space inside, and the brass plate on its base. */
export const CASE = { x: 396, y: 172, w: 728, h: 436 };
export const IN = { x: 414, y: 190, w: 692, h: 372 };
export const BRASS = { x: 470, y: 569, w: 580, h: 32 };
/** The opening in the thick wall. */
export const HATCH = { y0: 346, y1: 446 };
/** The doors between rooms: a cut lintel down to here, open below. */
export const DOOR = 232;
/** The ruler beside the case in layout: zero is the top of the card. */
export const RULER = { x: 334, w: 56, zero: 204 };
export const CARD = { x: 26, y: 14, w: 640 }; // inside the case, true size
/** The cabinet of letters in style: its drawers, and the letter on each. */
export const DRAWERS = { x: 54, y: 212, w: 71, h: 77, nx: 4, ny: 5 };
export const LETTERS = ["A", "a", "g", "R", "e", "Q", "k", "S", "&", "t", "G", "m", "W", "y", "?", "n", "f", "B", "3", "z"];
/** The two rollers on the far side, end on; the nip between them is level with the hatch's shelf. */
export const ROLLERS = { x: 194, r: 47, top: 392, low: 488 };
