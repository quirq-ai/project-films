// Typeset terminal cards (from the git film, with a prompt of its own per line). Their text is
// copied character for character from lab/out.txt; "..." marks what was left out.

/** The shared look of a card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .gap { height: ${Math.round(lh / 2)}px; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .o2 { color: var(--ink2); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

/**
 * A card of lines: [[cls, text], ...] where cls is "c" (a command, typed on after "$ "), "i" (a
 * command typed inside the container, after "/ # "), "o" (output), "o2" (dimmer output), "m"
 * ("..."), "g" (a gap). under: { lineIndex: "substring" } underlines that part of the line (its
 * <u> has id p-u<lineIndex>).
 */
export function termCard(ctx, p, { label, lines, under = {} }) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines.map(([c, s], i) => {
    if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    if (c === "i") return `<div class="ln" id="${p}-l${i}"><span class="ps">/ # </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    const cls = c === "m" ? " m" : c === "o2" ? " o2" : "";
    const u = under[i];
    if (u) {
      const at = s.indexOf(u);
      return `<div class="ln${cls}" id="${p}-l${i}">${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${p}-u${i}"></u></span>${e(s.slice(at + u.length))}</div>`;
    }
    return `<div class="ln${cls}" id="${p}-l${i}">${e(s)}</div>`;
  }).join("");
  return `${bar(label)}<div class="body">${body}</div>`;
}
