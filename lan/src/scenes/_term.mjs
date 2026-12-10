// Typeset terminal cards. Every line is real output from the LOCAL RUN on this Mac (FACTS.md),
// copied character for character; "…" marks lines left out, and invite codes are cut short
// the README's way (lan_koq7w3…). Placement is by absolute pixels so callouts can find a line.

/** The shared look of a terminal card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30, gap = 18 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .gap { height: ${gap}px; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** Geometry of a card: where line i sits on screen (top and middle), for callouts. */
export function geom({ x, y, font = 21, lh = 34, pad = 24, padX = 30, gap = 18, lines }) {
  const cw = font * 0.6; // JetBrains Mono advance
  const tops = [];
  let t = y + 2 + 56 + pad;
  for (const [c] of lines) {
    tops.push(t);
    t += c === "g" ? gap : lh;
  }
  const h = t + pad + 2 - y;
  return {
    h,
    top: (i) => tops[i],
    mid: (i) => tops[i] + lh / 2,
    /** x of column n in line i (0-based), counting the "$ " of a command */
    col: (i, n) => x + 2 + padX + n * cw,
    cw,
  };
}

/** A card: lines are [cls, text]: "c" a command, "o" output, "m" a "…" line, "g" a gap.
 *  under: { lineIndex: substring } puts an underline (id p-u<i>) under that part of the line. */
export function termCard(ctx, p, { label, lines, under = {}, x, y, w, cls = "" }) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines
    .map(([c, s], i) => {
      if (c === "g") return `<div class="gap" id="${p}-l${i}"></div>`;
      if (c === "c") return `<div class="ln" id="${p}-l${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>`;
      const u = under[i];
      if (u) {
        const at = s.indexOf(u);
        return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${p}-u${i}"></u></span>${e(s.slice(at + u.length))}</div>`;
      }
      return `<div class="ln${c === "m" ? " m" : ""}" id="${p}-l${i}">${e(s)}</div>`;
    })
    .join("");
  return `<div class="term ${cls}" id="${p}" style="left:${x}px;top:${y}px;width:${w}px"><div class="bar"><i></i><i></i><i></i><span>${e(label)}</span></div><div class="body">${body}</div></div>`;
}
