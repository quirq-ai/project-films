// The one map of this film, in screen pixels: every plate is mounted one to one at (0, 0), so a
// plate, a scene and a moving slip all read the same numbers. On the left the core (a cabinet of
// 489 drawers), in the middle the front of the house with its one door, on the right the rooms
// behind it, one over another: Claude Code, Codex, Hermes, OpenClaw, and one that is empty.

export const GROUND = 871;

// ---------------------------------------------------------------- the core
export const CORE = { x: 110, y: 206, w: 480, b: 716 };
/** The small drawers: 27 x 17 places, 458 drawers and a lock. */
export const SMALL = { x: 120.5, y: 221, cw: 17, ch: 13, cols: 27, rows: 17, lock: 13 };
/** The large drawers hold the 54 places. Nine boxes to a row, six rows. */
export const LARGE = { x: 120.5, y: 472, cw: 51, ch: 40, cols: 9, rows: 6 };
export const BOX = { dx: 4, dy: 5, w: 43, h: 30 };
/** How many places each of the 31 files has, in the order of their names (lab/count.py). */
const PLACES = [1, 5, 1, 3, 1, 1, 2, 1, 2, 2, 1, 1, 1, 1, 1, 6, 2, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 4, 2, 1, 2];
/** The drawers that hold them: [row, first box, how many]. A drawer goes into the first row with
 *  room for it. */
export const DRAWERS = (() => {
  const left = PLACES.slice(), out = [];
  for (let row = 0; left.length; row++) {
    let at = 0;
    for (let i = 0; i < left.length; ) {
      if (at + left[i] <= LARGE.cols) { out.push([row, at, left[i]]); at += left[i]; left.splice(i, 1); } else i++;
    }
  }
  return out;
})();
/** The 54 boxes: their top left corners. */
export const BOXES = DRAWERS.flatMap(([r, c, n]) => Array.from({ length: n }, (_, i) => [LARGE.x + (c + i) * LARGE.cw + BOX.dx, LARGE.y + r * LARGE.ch + BOX.dy])).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
/** The small drawer of one core file. 458 files have no place: they fill the cells in the order of
 *  their names, and the lock takes one cell. */
export const smallCell = (i) => { const n = i < SMALL.lock ? i : i + 1; return [SMALL.x + (n % SMALL.cols) * SMALL.cw, SMALL.y + Math.floor(n / SMALL.cols) * SMALL.ch]; };
/** services/cowork_agent/engine/dispatcher.py: core file 170 of 489, with 16 of the 31 before it. */
export const DISPATCHER = 170 - 16;
if (BOXES.length !== 54 || DRAWERS.length !== 31 || Math.max(...DRAWERS.map((d) => d[0])) !== LARGE.rows - 1) throw new Error("the 54 places do not fit their drawers");
if (SMALL.cols * SMALL.rows - 1 + DRAWERS.length !== 489) throw new Error("the cabinet does not have 489 drawers");

// ---------------------------------------------------------------- the house
export const FRONT = { x: 624, w: 176, y: 206 };
export const DOOR = { x: 662, y: 662, w: 100, h: 195 };
/** The name plates over the door, one for each card. */
export const PLATES = [0, 1, 2, 3, 4].map((i) => ({ x: 640, y: 222 + i * 83, w: 144, h: 58 }));
export const YS = [206, 339, 472, 605, 738, 871];
export const ROOM = { x0: 800, x1: 1798, end: 1810, up: 5, down: 4 };
/** One room: its ceiling and floor. */
export const room = (i) => ({ top: YS[i] + ROOM.up, floor: YS[i + 1] - ROOM.down });
export const BOOTH = 880; // the middle of a translator's desk
export const STRIP = { x: 966, w: 688, dy: 48, h: 68 }; // what goes between a translator and its agent
export const AGENT = { x: 1676, s: 0.37 };
/** The calculator, big at the left (frame 13) and then in the fifth room, at the agents' end. */
export const CALC = { x: 134, y: CORE.b - 372 * 0.96, s: 0.96 }; // it stands on the cabinet's table
export const BC = { s: 0.25, x: 1676, y: YS[5] - ROOM.down - 372 * 0.25 };

// ---------------------------------------------------------------- the slip and where it waits
export const SLIP = { x: 122, y: 752, w: 464, h: 100, paper: [312, 86], tag: [306, 52, 158, 42] }; // the paper, and the tag on its string
/** From the middle of the waiting slip to the middle of the doorway. */
export const GO = { x: DOOR.x + DOOR.w / 2 - SLIP.x - SLIP.w / 2, y: DOOR.y + DOOR.h / 2 + 18 - SLIP.y - SLIP.h / 2 };
/** The way behind the wall, from the doorway up to the desk in one room. */
export const way = (i) => `M${DOOR.x + DOOR.w + 15} 812L795 812L795 ${room(i).floor - 34}L822 ${room(i).floor - 34}`;
export const AGENTS = ["Claude Code", "Codex", "Hermes", "OpenClaw"]; // always in this order
export const LABELS = ["claude_code", "codex", "hermes", "openclaw"];
