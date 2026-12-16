// Typeset terminal cards (after the git film's). Their text is copied character for character from
// the run on this Mac (lab/out.txt); the prompt is the one the program itself shows.

/** The shared look of a card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 20, padX = 28 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 34px 60px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 48px; display: flex; align-items: center; gap: 11px; padding: 0 20px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 12px; height: 12px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .bar span { margin-left: 14px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .gap { height: ${Math.round(lh / 2)}px; }
${sc} .ps { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/**
 * A card of lines. Each is [kind, text, prompt]: "c" a command, typed on after its prompt; "o" the
 * program's answer; "g" a gap. under: { lineIndex: "part" } underlines a part (its <u> is p-u<i>).
 * Ids: p-l<i> for a line, p-c<i> for the typed part of a command.
 */
export function termCard(ctx, p, { label, lines, under = {} }) {
  const e = ctx.esc, q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines.map(([kind, s, ps = "$ "], i) => {
    if (kind === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    if (kind === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">${e(ps)}</span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
    const u = under[i];
    if (!u) return `<div class="ln" id="${p}-l${i}">${e(s)}</div>`;
    const at = s.indexOf(u);
    return `<div class="ln" id="${p}-l${i}">${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${p}-u${i}"></u></span>${e(s.slice(at + u.length))}</div>`;
  }).join("");
  return `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div><div class="body">${body}</div>`;
}
