// The hall from close by, as it stands on the right in frames 09, 10 and 11: the board, and ten seats under it.
// On the left of it is always the file. The rows of both are at the same height.
import { CLOSE, hallFrame, seats } from "../../assets/plates/src/close.mjs";
import { board, boardAt } from "./_board.mjs";

export const C = CLOSE, AT = boardAt(CLOSE);
/** The page that stands beside the board: the spine on its right, its rows at the height of the board's rows. */
export const PG = (() => { const s = CLOSE.pitch / 17.6; return { x: 600, y: CLOSE.y + 7 + 112 * s, s, sx: 480 / (108 * s) }; })();

/** states: for each job the sides its slat needs, the one that shows first in front. */
export const hallClose = (id, states, { up = false } = {}) => `${hallFrame(id + "-hall", { hooks: [[1120, 352], [1640, 352]] })}
${board(id + "-b", CLOSE, states)}
${seats(id + "-p", { up })}`;

export const hallCss = (sc) => `
${sc} .wr { color: var(--link); }
${sc} .pull { fill: var(--link); stroke: none; }
${sc} .plate-svg .inv { fill: var(--bg); }
${sc} .lab { position: absolute; top: 272px; font: italic var(--serif-w) 34px/1.16 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .lab.b { color: var(--link); }
`;
