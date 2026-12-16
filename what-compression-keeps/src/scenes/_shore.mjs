// What frames 12 and 13 share: the strip on the left, and the words and tin plates on the board.

import { BOARD } from "../../assets/plates/src/tower-geo.mjs";
import { minute, strip, rag, clear, P } from "./_paper.mjs";

export const AT = { x: -88, y: 112 };
/** The file, cut short twice: its first minute, the one before the lamp went out, that one, its last. */
export const FILE = [minute("16:00"), { more: "1,833 lines" }, minute("02:12"), minute("02:13"), { more: "1,035 lines" }, minute("07:59")];
/** The one tear of the film, clear of the line below it and of the words above. 13 to 21 use it. */
export const EDGE = clear(rag(P.w, { seed: 5, amp: 11 }), -3);
export const LAST = AT.y + (FILE.length - 1) * P.h; // where the last minute begins

export const shoreCss = (sc) => `
${sc} .ov text.bl { font-size: 37px; font-weight: 500; letter-spacing: 5px; }
${sc} .ov text.bt { font-size: 22px; font-weight: 600; letter-spacing: 7px; fill: var(--muted); }
${sc} .tin rect { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .tin .ho { fill: var(--bg); stroke: var(--ink); stroke-width: 1.8; }
${sc} .ov .tin text { font-family: var(--display); font-weight: var(--display-w); font-size: 74px; letter-spacing: 1px; }
${sc} .q { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
${sc} .ov text.qt { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 46px; fill: var(--link); }
`;
/** The board's title and its three row names. */
export const words = (id) => `<text class="bt" id="${id}-bt" x="${BOARD.x + BOARD.w / 2 + 3}" y="${BOARD.title}" text-anchor="middle">THE LIGHTHOUSE, NOW</text>${["LAMP", "WIND", "DOOR"].map((t, i) => `<text class="bl" id="${id}-bl${i}" x="${BOARD.label}" y="${BOARD.rows[i] + 13}">${t}</text>`).join("")}`;
/** The tin plates, as the newest lines have them. Each swings on its hooks: #<id>-tin<i>. */
export const tins = (id) => ["LIT", "14", "SHUT"].map((t, i) => {
  const { x, w, h } = BOARD.slot, y = BOARD.rows[i];
  return `<g class="tin" id="${id}-tin${i}"><rect x="${x}" y="${y - h / 2 + 4}" width="${w}" height="${h}" rx="7"/><circle class="ho" cx="${x + 48}" cy="${y - h / 2 + 12}" r="4.6"/><circle class="ho" cx="${x + w - 44}" cy="${y - h / 2 + 12}" r="4.6"/><text x="${x + w / 2}" y="${y + 33}" text-anchor="middle">${t}</text></g>`;
}).join("");
