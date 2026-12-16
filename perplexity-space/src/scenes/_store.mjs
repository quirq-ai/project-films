// What frames 12, 13 and 16 share: the place on the ground, the two files on their table, and the row that
// stands for the sandbox in SPACE's database. Sizes are from lab/out.txt, section 3.
import { STORE as S, WIDE, B, at, mountCss, plateCss, px } from "./_mount.mjs";
import { boardCss, inMemory, MEM_Y } from "./_parts.mjs";

export { S };
export const storeCss = (sc) => `${plateCss(sc)}${boardCss(sc, px(WIDE, [S.board.x, 214]), Math.round(S.board.w * WIDE.s))}
${mountCss(`${sc} .pw`, WIDE)}
${sc} .plate-svg .K-place, ${sc} .plate-svg .K-hole1, ${sc} .plate-svg .K-hole2 { color: var(--muted); }
${sc} .ov .fn { fill: var(--ink2); font-size: 17px; letter-spacing: 2.4px; }
${sc} .ov .fs { fill: var(--ink); font-size: 46px; }
${sc} .ov .fu { fill: var(--ink2); font-size: 17px; letter-spacing: 1px; }
${sc} .db { position: absolute; left: 1236px; top: 226px; width: 554px; height: 158px; background: var(--surface); border: 2.5px solid var(--ink); border-radius: 8px; }
${sc} .db .t { position: absolute; left: 22px; top: 17px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 3.4px; color: var(--ink); white-space: nowrap; }
${sc} .db .g { position: absolute; left: 0; right: 0; height: 2px; background: var(--line); }
${sc} .db .c { position: absolute; left: 22px; top: 62px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); }
${sc} .db .v { position: absolute; left: 22px; top: 106px; font: 500 28px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .db .b { left: 250px; }
${sc} .db .on { color: var(--link); font-weight: 600; }
${sc} .db .ring { position: absolute; left: 8px; right: 8px; top: 92px; height: 56px; border: 3px solid var(--link); border-radius: 7px; }
${sc} .db .cut { position: absolute; left: 14px; right: 14px; top: 118px; height: 4px; background: var(--link); transform-origin: 0 50%; }
`;
/** The row, and what it says. */
export const row = (p, states, marks = []) => `<div class="db" id="${p}-db"><div class="t">A ROW IN A DATABASE</div><div class="g" style="top:48px"></div><div class="c">SANDBOX</div><div class="c b">STATE</div><div class="g" style="top:86px"></div><div class="v" id="${p}-id">sbx_…</div>${states.map(([id, t, on]) => `<div class="v b${on ? " on" : ""}" id="${p}-${id}">${t}</div>`).join("")}${marks.map((m) => `<div class="${m}" id="${p}-${m}"></div>`).join("")}</div>`;
/** What is written on the two files. */
export function filesText(p) {
  const [x, y, w, h] = S.mem, [u, v, m, n] = S.dsk;
  return `<g id="${p}-f1"><text class="mo fn" x="${x + 18}" y="${y + 34}">MEMORY</text><text class="num fs" x="${x + 18}" y="${y + h - 22}">62.0</text><text class="mo fu" x="${x + 98}" y="${y + h - 22}">MB</text></g>
<g id="${p}-f2"><text class="mo fn" x="${u + 18}" y="${v + 34}">DISK</text><text class="num fs" x="${u + 18}" y="${v + n - 22}">0.4</text><text class="mo fu" x="${u + 78}" y="${v + n - 22}">MB</text></g>`;
}
/** The 40, where it lies in the memory, and how far it is from there to the file. */
export const cell = (p) => inMemory(S.box, `${p}-cell`, 40);
const [cx, cy] = at(S.box, B.MEM[0] + B.MEM[2] / 2, B.MEM[1] + MEM_Y);
export const TO_FILE = [S.mem[0] + 148 - cx, S.mem[1] + 92 - cy].map((n) => Math.round(n * 10) / 10);
