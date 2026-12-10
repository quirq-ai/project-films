// Typeset terminal and code cards (the pattern of xo-claude-plugin/src/scenes/_term.mjs). Their
// text is copied character for character from a run on this Mac (FACTS.md "Local runs") or
// from the repo's own files; "…" marks what is left out (whole lines, or a long run of
// commands inside a quoted argument). STORYBOARD.md says what each card leaves out.

/** The shared look of a card, scoped to one scene. */
export const termCss = (sc, { font = 18, lh = 30, pad = 20, padX = 28 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .bar span { margin-left: 18px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .gap { height: ${Math.round(lh / 2)}px; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .o2 { color: var(--ink2); }
${sc} .cm { color: var(--ink2); font-style: italic; }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

/**
 * A card of lines: [[cls, text], ...] where cls is "c" (a command after a "$ " prompt), "o"
 * (output), "o2" (dimmer output), "cm" (a code comment), "m" ("…"), "g" (a gap). under:
 * { lineIndex: "substring" } underlines that part of the line (its <u> has id p-u<lineIndex>).
 */
export function termCard(ctx, p, { label, lines, under = {} }) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines.map(([c, s], i) => {
    if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
    const u = under[i];
    const txt = (t) => {
      if (!u) return e(t);
      const at = t.indexOf(u);
      if (at < 0) throw new Error(`${p}: "${u}" not in line ${i}`);
      return `${e(t.slice(0, at))}<span class="hl">${e(u)}<u id="${p}-u${i}"></u></span>${e(t.slice(at + u.length))}`;
    };
    if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${txt(s)}</span></div>`;
    const cls = c === "m" ? " m" : c === "o2" ? " o2" : c === "cm" ? " cm" : "";
    return `<div class="ln${cls}" id="${p}-l${i}">${txt(s)}</div>`;
  }).join("");
  return `${bar(label)}<div class="body">${body}</div>`;
}
