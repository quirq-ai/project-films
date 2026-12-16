// The office seen whole, for 04 to 07, 15, 18 and 19: the same wall of 20,000 drawers, the same eight
// pins on it, and the database's counter in front. Everything is placed by wall-geo.mjs.
import { BLUE, C, W, cell } from "../../assets/plates/src/wall-geo.mjs";
import { mark } from "../../assets/plates/src/parts.mjs";
import { own } from "./_mount.mjs";

export { BLUE, C, W, cell };
export const TIMED = "MADE-UP RECORDS, REALLY TIMED";

/** One pin: a dot on the drawer, a thread, the umbrella, its tag. */
const pin = (id, i, [t, dx, dy]) => {
  const [x, y] = cell(t), a = x + dx, b = y + dy, r = Math.round;
  return `<g id="${id}-p${i}" class="pin" data-o="${r(x)} ${r(y)}"><path class="halo" stroke-width="6" d="M${x} ${y}L${a} ${b - 6}"/><circle class="halo" stroke-width="5" cx="${x}" cy="${y}" r="4"/><path class="a" stroke-width="2" d="M${x} ${y}L${a} ${b - 6}"/><circle class="al" cx="${x}" cy="${y}" r="4.6"/><path class="halo" stroke-width="6.5" d="M${a} ${b + 16}V${b + 32}C${a} ${b + 39} ${a - 10} ${b + 39} ${a - 10} ${b + 32}"/>${mark(a, b + 14, 1)}<rect class="kf" x="${a - 33}" y="${b + 43}" width="66" height="26" rx="4" stroke-width="1.6"/><text class="mono ta" x="${a}" y="${b + 62}" font-size="18" font-weight="600" text-anchor="middle">${t}</text></g>`;
};
export const pins = (id) => `<svg class="over" viewBox="0 0 1920 1080">${BLUE.map((b, i) => pin(id, i, b)).join("")}</svg>`;

export const roomCss = (sc) => `
${sc} .plate-wall path, ${sc} .plate-wall rect { stroke-dasharray: none; }
${sc} .plate-wall .K-line { color: var(--ink); }
${sc} .np { position: absolute; left: ${C.name[0]}px; top: ${C.name[1]}px; width: ${C.name[2]}px; height: ${C.name[3]}px; text-align: center; }
${sc} .np .s { position: absolute; left: 0; right: 0; top: 20px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; text-indent: 2px; color: var(--muted); }
${sc} .np .n { position: absolute; left: 0; right: 0; top: 46px; font: var(--display-w) 82px/1 var(--display); color: var(--ink); letter-spacing: 0; }
${sc} .bd { position: absolute; left: ${C.board[0]}px; top: ${C.board[1]}px; width: ${C.board[2]}px; height: ${C.board[3]}px; }
${sc} .bd > * { position: absolute; }
`;
/** The wall and its counter. The plate's groups: .K-open (a <g> a cabinet), .K-line, .K-counter, .K-counterx. */
export const wall = (ctx, sc) => own(ctx.plate("wall"), sc);
/** The database's nameplate. */
export const nameplate = (id, name = "SQLite", over = "A DATABASE") => `<div class="np"><div class="s" id="${id}-nps" data-layout-allow-overlap>${over}</div><div class="n" id="${id}-npn">${name}</div></div>`;
