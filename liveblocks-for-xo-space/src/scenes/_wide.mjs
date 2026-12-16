// What stands in the hall on the wide sheet, in frames 12, 14, 15 and 16: the board, the wire from the pen,
// the box for notes at the office window, and the small numbers that give the order of things.
import { ME, at, dbox, dring, p } from "../../assets/plates/src/kit.mjs";
import { wire } from "../../assets/plates/src/close.mjs";
import { mark } from "../../assets/plates/src/parts.mjs";
import { BOARD, BOOK, OFFICE } from "../../assets/plates/src/market-geo.mjs";
import { markAt } from "../../assets/plates/src/parts.mjs";
import { board, boardAt } from "./_board.mjs";

export const WB = BOARD, WA = boardAt(BOARD);
/** states: for each job the sides its slat needs, the one that shows first in front. */
export const wideBoard = (id, states) => board(id + "-b", BOARD, states);
export const wideWire = (id) => wire(id + "-w", [[933, 512], [960, 512], [960, WA.row(0)], [BOARD.x - 13, WA.row(0)]], { wheels: [[953, 505], [967, WA.row(0) + 7]], on: 7, off: 5, w: 1.8 });
export const noteBox = (id) => `<g class="K pr" id="${id}-box">${dbox(ME, OFFICE.x1 + 6, 692, 56, 34, 1.8, "bg", 7, 5)}${p(ME, `M${OFFICE.x1 + 18} 703L${OFFICE.x1 + 50} 703`, 2.6)}</g>`;

/** One row's mark in the small book, in a group of its own: the state it has later. */
export const laterMark = (id, i, state) => `<g class="K" id="${id}" opacity="0">${mark(at(BOOK.x, BOOK.y), ...markAt(i), 4.4, state).join("")}</g>`;

/** A step's number: a full disc for what is built, a dashed ring for what is proposed. */
export const step = (id, n, x, y, proposed) => `<g class="${proposed ? "pr" : "K"} stp" id="${id}">${proposed ? `<circle cx="${x}" cy="${y}" r="15" class="bg" stroke="none"/>${dring(ME, x, y, 15, 2, "", 6, 4)}` : `<circle cx="${x}" cy="${y}" r="15" fill="currentColor" stroke="none"/>`}<text class="mono${proposed ? "" : " inv"}" x="${x}" y="${y + 6.4}" text-anchor="middle" font-size="18" font-weight="600">${n}</text></g>`;

export const wideCss = (sc) => `
${sc} .wr { color: var(--link); }
${sc} .pull { fill: var(--link); stroke: none; }
${sc} .plate-svg .inv { fill: var(--bg); }
`;
