// Typeset terminal cards. The text is real output, copied character for character: the
// LOCAL RUN of ./library at 39b1c59 on made-up projects (05, 07) and the anonymous reads of
// GitHub (11), all in FACTS.md; "…" marks lines left out. Plate placement for the plate
// scenes lives here too.

/** The shared look of a terminal card, scoped to one scene. Ligatures are off, so "<!--",
 *  "-->" and "://" show as the characters the command printed. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30, gap = 12 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar > span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .bar span b { font-weight: 600; color: var(--link); }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .gap { height: ${gap}px; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** The title bar; label may hold markup (a <b> for the accent word). */
export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

/**
 * A card body of lines: [[cls, text], ...] where cls is "c" (a command, typed with k.typeOn on
 * #p-cI), "o" (output), "m" ("…"), "g" (a gap). under[i] underlines a phrase of line i (a
 * string, id p-uI) or several (an array, ids p-uI-J); each must occur once in the line.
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

/** Line geometry for a card: top(i), mid(i) and its height H. TM = { y, lh, pad, gap }. */
export function geometry(TM, lines) {
  const top = (i) => TM.y + 2 + 56 + TM.pad + lines.slice(0, i).reduce((a, [c]) => a + (c === "g" ? TM.gap : TM.lh), 0);
  const mid = (i) => top(i) + TM.lh / 2;
  return { top, mid, H: top(lines.length) + TM.pad + 2 - TM.y };
}

/** Plate placement: 1600x1000 at 0.9, left edge at screen x 240; top given per scene. */
export const plateAt = (y) => ({ s: 0.9, x: 240, y, w: 1440, h: 900 });

/** CSS for a plate wrapper and its keyed groups (ink strokes, ink2 text). A scene draws a
 *  keyed group in its own motion (motion functions are serialized, so they cannot import). */
export const plateCss = (sc, PL) => `
${sc} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink2); }
${sc} .plate-svg .mono { font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
`;
