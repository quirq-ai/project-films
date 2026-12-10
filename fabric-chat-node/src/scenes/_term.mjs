// Typeset file cards (from the Launchpad film's terminal cards). F04 sets the template's own
// company.json in one, character for character, as the repository ships it (bde14c3).

/** The shared look of a terminal card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar > span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .bar span b { font-weight: 600; color: var(--link); }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** The title bar; label may hold markup (a <b> for EXAMPLE, a .hl span). */
export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

/**
 * A card body of lines: [[cls, text], ...] where cls is "c" (a command, typed with k.typeOn on
 * #p-cI), "o" (output), "m" ("…"), "g" (a gap). under[i] underlines a word of line i (a string,
 * id p-uI) or several (an array, ids p-uI-J); each must occur once in the line.
 */
export function termBody(ctx, p, lines, under = {}) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const marks = (s, i) => {
    const u = under[i];
    if (!u) return e(s);
    const list = (Array.isArray(u) ? u : [u]).map((w, j) => ({ w, at: s.indexOf(w), id: Array.isArray(u) ? `${p}-u${i}-${j}` : `${p}-u${i}` })).sort((a, b) => a.at - b.at);
    let out = "", from = 0;
    for (const { w, at, id } of list) {
      if (at < from) throw new Error(`underline "${w}" not found once in line ${i} of ${p}`);
      out += e(s.slice(from, at)) + `<span class="hl">${e(w)}<u id="${id}"></u></span>`;
      from = at + w.length;
    }
    return out + e(s.slice(from));
  };
  return lines.map(([c, s], i) => {
    if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${marks(s, i)}</div>`;
  }).join("");
}

/** Line geometry for a card: top(i), mid(i) and its height H. */
export function geometry(TM, lines) {
  const top = (i) => TM.y + 2 + 56 + TM.pad + lines.slice(0, i).reduce((a, [c]) => a + (c === "g" ? TM.gap : TM.lh), 0);
  const mid = (i) => top(i) + TM.lh / 2;
  return { top, mid, H: top(lines.length) + TM.pad + 2 - TM.y };
}
