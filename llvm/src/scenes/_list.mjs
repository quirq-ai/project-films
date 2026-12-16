// A list of steps as the film shows it: every line from the lab, numbered, on one sheet. Rows are
// absolutely placed, so that a scene can strike them, move them or fill them one at a time.
import { bare } from "./_lab.mjs";

export const rowsOf = (list) => list.blocks.flatMap((b) => b.steps.map((s, i) => ({ text: bare(s), block: i === 0 ? b.name : "" })));

/** o: { x, y, w, pitch, font, gut } in screen pixels; y is the top of the first row. */
export const listCss = (sc, o) => `
${sc} .sheet { position: absolute; left: ${o.x}px; top: ${o.y - 12}px; width: ${o.w}px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); }
${sc} .rw { position: absolute; left: ${o.x}px; width: ${o.w}px; height: ${o.pitch}px; font: 400 ${o.font}px/${o.pitch}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .rw .no { position: absolute; left: 0; width: ${o.gut - 14}px; text-align: right; font-size: ${Math.round(o.font * 0.78)}px; color: var(--muted); }
${sc} .rw .tx { position: absolute; left: ${o.gut}px; }
${sc} .rw .bn { position: absolute; right: 16px; font-size: ${Math.round(o.font * 0.86)}px; color: var(--muted); }
`;
export const listHtml = (ctx, p, rows, o) => `<div class="sheet" id="${p}-sheet" style="height:${rows.length * o.pitch + 24}px"></div>${rows
  .map((r, i) => `<div class="rw" id="${p}-r${i}" style="top:${(o.y + i * o.pitch).toFixed(1)}px"><span class="no">${i + 1}</span><span class="tx" id="${p}-t${i}">${ctx.esc(r.text)}</span>${r.block ? `<span class="bn">${ctx.esc(r.block)}</span>` : ""}</div>`)
  .join("")}`;
