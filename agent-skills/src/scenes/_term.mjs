// Typeset cards: the prompt (01, 02, 13) and the README's two commands (06). Nothing on them is
// output: the prompt is the README's own example (README.md:21), typed for the film and never
// sent to an agent, and the commands are README.md:17-18 as written. The look follows the xo
// film's terminal cards.

/** The shared look of a card, scoped to one scene. */
export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .hl { position: relative; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;

// ------------------------------------------------------------------ the prompt (01, 02, 13)
export const CARD = { x: 410, y: 250, w: 1100 };
export const RAIL = { x: 110, y: 0, w: 1700, s: 1700 / 1600 };
/** Screen x of rail station n (assets/plates/src/rail.mjs: x = 120 + (n - 1) * 151). */
export const railX = (n) => Math.round(RAIL.x + (120 + (n - 1) * 151) * RAIL.s);
export const PROMPT = "make an explainer film for this repo";

export const promptCss = (sc) => `${termCss(sc, { font: 40, lh: 60, pad: 30, padX: 36 })}
${sc} .pc { left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; }
${sc} .rail { position: absolute; left: ${RAIL.x}px; top: ${RAIL.y}px; width: ${RAIL.w}px; height: ${Math.round(1000 * RAIL.s)}px; }
${sc} .rail .plate-svg text { font-variant-ligatures: none; }
`;

/** The prompt card, its leader down to step 1, and the rail of ten steps. p prefixes the ids. */
export function promptCard(ctx, p) {
  const x1 = railX(1), bottom = CARD.y + 180;
  return `<div class="term pc" id="${p}-card">${bar("EXAMPLE · THE README'S OWN PROMPT")}<div class="body"><div class="ln"><span class="ps">› </span><span class="hl"><span id="${p}-cmd" data-text="${PROMPT}">${PROMPT}</span><u id="${p}-u"></u></span></div></div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="${p}-lead" d="M${CARD.x + 40} ${bottom}V${bottom + 52}H${x1}V${bottom + 104}"/><path pathLength="100" id="${p}-head" d="M${x1 - 8} ${bottom + 94}L${x1} ${bottom + 106}L${x1 + 8} ${bottom + 94}"/></svg>
<div class="rail" id="${p}-rail">${ctx.plate("rail")}</div>`;
}

// ------------------------------------------------------------------ a card of lines (06)
/** lines: [[cls, text], ...] where cls is "c" (a command) or "o" (other text). */
export function termCard(ctx, p, { label, lines }) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const body = lines
    .map(([c, s], i) => (c === "c" ? `<div class="ln" id="${p}-row${i}"><span class="ps">$ </span><span id="${p}-c${i}" data-text="${q(s)}">${e(s)}</span></div>` : `<div class="ln" id="${p}-row${i}">${e(s)}</div>`))
    .join("");
  return `${bar(label)}<div class="body">${body}</div>`;
}
